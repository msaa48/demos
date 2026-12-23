const TPL = "</head>\n<body>\n<div class=\"demo\" id=\"demo\"></div>\n<div class=\"nav\">{{LOGO}}<a href=\"#pj0\">الكورسات</a><a href=\"#ct\">تواصل</a></div>\n<section class=\"hero\">\n  {{WM}}{{MOTTO}}\n  <p id=\"ab\"></p>\n  <button class=\"btn\" id=\"hc\">اسأل المساعد</button> <a class=\"btn o\" id=\"hw\" target=\"_blank\" rel=\"noopener\">واتساب</a>\n  <div class=\"chips\">{{CHIPS}}</div>\n</section>\n<main>\n  <section class=\"vid\" id=\"vd\"><img alt=\"لقطات من {{SHORT}}\" width=\"200\" height=\"115\" loading=\"lazy\" decoding=\"async\"></section>\n  <h2 class=\"s\" id=\"pj0\">{{PJT}}</h2><div id=\"pj\"></div>{{SECTIONS}}\n  <section class=\"pick\" id=\"pk\">\n    <h2>جرّب الفرق</h2>\n    <div class=\"grid\">\n      <button class=\"opt good\" id=\"og\"><i class=\"ic\"></i><b>مساعدنا</b><small>بيرد من بيانات السنتر بس</small><em class=\"go\">جرّبه</em></button>\n      <button class=\"opt bad\" id=\"ob\"><i class=\"ic\"></i><b>مساعد بيخترع</b><small>أسعار ومواعيد حصص من دماغه</small><span class=\"tag\">⚠ مثال غلط · وهمي</span></button>\n    </div>\n  </section>\n  <section class=\"contact\" id=\"ct\">\n    <h2 style=\"margin-bottom:8px\">تواصل معنا</h2>\n    <p id=\"ad\" style=\"margin-bottom:10px\"></p>\n    <input id=\"cn\" placeholder=\"الاسم\" autocomplete=\"name\">\n    <input id=\"cp\" placeholder=\"رقم التليفون\" inputmode=\"tel\" autocomplete=\"tel\">\n    <textarea id=\"cq\" rows=\"3\" placeholder=\"الاستفسار\"></textarea>\n    <button class=\"btn wa\" id=\"fs\" style=\"width:100%\">ابعت على واتساب</button>\n    <p style=\"margin-top:8px;font-size:.8rem;opacity:.8\">الرسالة بتتفتح على واتساب السنتر وإنت اللي بتبعتها.</p>\n    <a class=\"btn o\" id=\"ca\" style=\"margin-top:10px\">اتصل بنا</a>{{CALLS}}<a id=\"wl\" style=\"display:none\"></a>\n  </section>\n  <div style=\"text-align:center;padding:4px 0 14px\"><button id=\"dv\" aria-label=\"dev\">⚙</button></div>\n</main>\n<div class=\"bar\"><a class=\"c\" id=\"bc\">اتصل</a><a class=\"w\" id=\"bw\" target=\"_blank\" rel=\"noopener\">واتساب</a><button class=\"a\" id=\"ba\">اسأل المساعد</button></div>\n\n<div id=\"dp\" role=\"dialog\">\n  <div class=\"dh\"><b>لوحة المطوّر</b><button id=\"dx\" aria-label=\"إغلاق\">×</button></div>\n  <div class=\"db\">\n    <div id=\"dl\">\n      <input id=\"dpw\" type=\"password\" placeholder=\"كلمة السر\" autocomplete=\"current-password\">\n      <button class=\"btn\" id=\"dgo\" style=\"margin-top:10px;width:100%\">دخول</button>\n    </div>\n    <div id=\"dm\" style=\"display:none\">\n      <div id=\"dk\" style=\"display:grid;gap:8px\"></div>\n    </div>\n    <div class=\"msg\" id=\"dg\"></div>\n  </div>\n</div>\n\n<div id=\"panel\" role=\"dialog\">\n  <div class=\"ph good\" id=\"ph\"><b id=\"pt\"></b><button id=\"cl\" aria-label=\"إغلاق\">×</button></div>\n  <div id=\"warn\">⚠ ده مثال لنظام غلط: الأسعار والمواعيد اللي بيقولها وهمية ومش أسعار {{OF}}. السنتر ماقالش أي حاجة منها.</div>\n  <div id=\"msgs\"></div>\n  <div class=\"pf\">\n    <div class=\"row\" id=\"info\">\n      <input id=\"nm\" placeholder=\"اسمك (اختياري)\" autocomplete=\"name\">\n      <input id=\"tl\" placeholder=\"تليفونك (اختياري)\" inputmode=\"tel\" autocomplete=\"tel\">\n    </div>\n    <div class=\"row\">\n      <input id=\"in\" placeholder=\"اكتب سؤالك...\">\n      <button class=\"btn\" id=\"sd\">إرسال</button>\n    </div>\n    <button class=\"btn wa\" id=\"wa\">ابعت على واتساب</button>\n  </div>\n</div>";
// ===== القالب المشترك لكل السناتر والمدرسين: متعدلش هنا عشان سنتر واحد =====
// بيانات السنتر في <فولدر السنتر>/site.js (SITE + UI + FAKE) والصور في <فولدر الشركة>/img/
// مسودة التعديل من لوحة ⚙: بتتطبق على الموبايل ده بس لحد ما site.js الجديد يترفع
const DRAFT_KEY = "edu_" + UI.slug + "_draft";
const ORIGINAL = JSON.parse(JSON.stringify({ SITE, UI }));
let HAS_DRAFT = false;
try { const d = JSON.parse(localStorage.getItem(DRAFT_KEY)); if (d) { Object.assign(SITE, d.SITE); Object.assign(UI, d.UI); HAS_DRAFT = true; } } catch (e) {}
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const rs = document.documentElement.style;
  Object.entries(UI.vars || {}).forEach(([k, v]) => rs.setProperty("--" + k, v));
  if (UI.css) { const st = document.createElement("style"); st.textContent = UI.css; document.head.appendChild(st); }
  const L = UI.ltr ? ' dir="ltr"' : "";
  const V = {
    SHORT: esc(UI.short),
    OF: esc(UI.of || UI.short),
    LOGO: '<div class="logo"' + (UI.ltr ? ' dir="ltr" style="text-align:right"' : "") + ">" + esc(UI.short) + "<small" + (UI.ltr ? ' dir="rtl"' : "") + ">" + esc(UI.sub) + "</small></div>",
    WM: '<div class="wm"' + L + ">" + esc(UI.short) + "</div>",
    MOTTO: SITE.motto ? '\n  <p id="mt" dir="ltr" style="letter-spacing:.14em;font-size:.78rem;font-weight:700;color:var(--gd);margin:2px 0 6px"></p>' : "",
    CHIPS: (UI.chips || []).map(c => "<span>" + esc(c) + "</span>").join(""),
    PJT: esc(UI.projectsTitle || "الكورسات"),
    SECTIONS: (UI.sections || []).map((x, i) => '\n  <h2 class="s">' + esc(x.title) + "</h2>" + (x.cards ? '<div id="sx' + i + '"></div>' : '<div class="pr" id="sx' + i + '"></div>')).join(""),
    CALLS: (UI.calls || []).map((c, i) => ' <a class="btn o" id="cx' + i + '" style="margin-top:10px">' + esc(c.label) + "</a>").join("")
  };
  document.body.insertAdjacentHTML("afterbegin", TPL.replace(/\{\{(\w+)\}\}/g, (x, k) => V[k]));
})();
// الصور: كل صورة مربوطة باسم مشروعها بالظبط في UI.img
const IMG = {};
Object.entries(UI.img || {}).forEach(([k, f]) => {
  const known = ["hero", "logo", "clip"].includes(k) || [].concat(SITE.courses || [], ...(UI.sections || []).filter(x => x.cards).map(x => SITE[x.cards] || [])).some(p => p.name === k);
  if (known) IMG[k] = f; else console.warn("صورة مش مربوطة بأي مشروع:", k);
});
const $ = id => document.getElementById(id);
const FALLBACK = "معلومة زي دي محتاج حد من الفريق يأكدها لك";
const MAX = 30;
const KEYS = { bad: "edu_" + UI.slug + "_bad_v1", good: "edu_" + UI.slug + "_good_v1" };
let mode = null, hist = [], busy = false;

// ----- عرض الصفحة من SITE -----
$("demo").textContent = SITE.sample ? "مثال توضيحي: السنتر والأسعار والمواعيد كلها وهمية." : "نموذج تجريبي من إعدادي" + (SITE.preparedBy ? " (" + SITE.preparedBy + ")" : "") + "، مش تابع لـ" + UI.short + " ولا معتمد منه.";
document.body.insertBefore($("demo"), document.querySelector(".bar")); // تنبيه "نموذج تجريبي" في آخر الصفحة
$("ab").textContent = SITE.about; $("ad").textContent = SITE.address;
$("ca").href = "tel:" + SITE.phone; $("wl").href = "https://wa.me/" + SITE.whatsapp;
// صورة بديلة بألوان الشركة للمشروع اللي لسه من غير صورة (رسمة مبنى مش صورة حقيقية)
function ph() {
  const v = UI.vars || {}, a = v.n || "#305040", b = v.n2 || "#1f3429", g = v.gd || "#d8a848";
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 420"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs><rect width="560" height="420" fill="url(#g)"/><path d="M280 140c-40-30-100-34-150-18v170c50-16 110-12 150 18 40-30 100-34 150-18V122c-50-16-110-12-150 18z" fill="' + g + '"/><path d="M280 140v170M160 160c30-6 60-2 90 12M160 200c30-6 60-2 90 12M160 240c30-6 60-2 90 12M400 160c-30-6-60-2-90 12M400 200c-30-6-60-2-90 12M400 240c-30-6-60-2-90 12" stroke="' + b + '" stroke-width="6" fill="none" stroke-linecap="round"/></svg>';
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
function cards(list, box) {
  list.forEach(p => {
    const d = document.createElement("article"); d.className = "pc";
    { const im = document.createElement("img"); im.src = IMG[p.name] || ph(); im.alt = p.name; im.loading = "lazy"; im.decoding = "async"; im.width = 560; im.height = 420; d.appendChild(im); }
    if (p.tagline) { const t = document.createElement("p"); t.className = "tg"; t.textContent = p.tagline; d.appendChild(t); }
    const h = document.createElement("h3"); h.textContent = p.name; d.appendChild(h);
    if (UI.badges && (p.payment || p.delivery)) { const bx = document.createElement("div"); bx.className = "tb"; [p.payment, p.delivery].filter(Boolean).forEach(t => { const sp = document.createElement("span"); sp.textContent = t; bx.appendChild(sp); }); d.appendChild(bx); }
    if (p.facts && p.facts.length) {
      const dt = document.createElement("details"); const sm = document.createElement("summary"); sm.textContent = "اعرف المزيد"; dt.appendChild(sm);
      const u = document.createElement("ul"); p.facts.forEach(f => { const l = document.createElement("li"); l.textContent = f; u.appendChild(l); });
      dt.appendChild(u); d.appendChild(dt);
    }
    $(box).appendChild(d);
  });
}
cards(SITE.courses, "pj");
(UI.calls || []).forEach((c, i) => { $("cx" + i).href = "tel:" + SITE[c.phone]; });
(UI.sections || []).forEach((x, i) => {
  if (x.cards) cards(SITE[x.cards] || [], "sx" + i);
  else [].concat(...x.points.map(k => SITE[k] || [])).forEach(p => { const d = document.createElement("div"); d.className = "pt"; const b = document.createElement("b"); b.textContent = p.name; const sp = document.createElement("span"); sp.textContent = p.note; d.append(b, sp); $("sx" + i).appendChild(d); });
});
if (SITE.motto && $("mt")) $("mt").textContent = SITE.motto;
if (IMG.hero) { const hr = document.querySelector(".hero"); hr.classList.add("hasimg"); hr.style.backgroundImage = "linear-gradient(rgba(0,0,0,.62),rgba(0,0,0,.72)),url(" + IMG.hero + ")"; }

// الفيديو (GIF) متضمّن جوّا الملف نفسه
(function () { const im = document.querySelector("#vd img"); if (im && IMG.clip) im.src = IMG.clip; else if (im) document.getElementById("vd").classList.add("off"); })();

// ===== لوحة المطوّر (زر ⚙ خافت في آخر الصفحة): مفتاح واحد لكل مزوّد =====
(function () {
  const ADMIN = SITE.workerUrl.replace(/\/edu-chat$/, "/admin");
  const PV = [
    ["gemini", "Google Gemini", "https://aistudio.google.com/apikey"],
    ["groq", "Groq", "https://console.groq.com/keys"],
    ["openrouter", "OpenRouter", "https://openrouter.ai/keys"],
    ["cohere", "Cohere (للتجربة بس)", "https://dashboard.cohere.com/api-keys"]
  ];
  const g = id => document.getElementById(id); let pw = "";
  const say = (t, bad) => { g("dg").textContent = t || ""; g("dg").style.color = bad ? "var(--r)" : "#1b6e2e"; };
  async function call(action, extra) {
    try {
      const r = await fetch(ADMIN, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.assign({ password: pw, action }, extra || {})) });
      const j = await r.json().catch(() => ({})); j._s = r.status; return j;
    } catch (e) { return { error: "net" }; }
  }
  const mk = (tag, txt, cls) => { const e = document.createElement(tag); if (txt) e.textContent = txt; if (cls) e.className = cls; return e; };
  function draw(keys) {
    const box = g("dk"); box.textContent = "";
    PV.forEach(([id, name, link]) => {
      const cur = keys.find(k => k.provider === id);
      const card = mk("div", "", "pc2");
      card.appendChild(mk("b", name));
      card.appendChild(mk("div", cur ? "✅ مضاف  ••••" + cur.tail : "غير مضاف"));
      const ta = mk("textarea"); ta.rows = 2; ta.placeholder = "الصق المفتاح هنا"; card.appendChild(ta);
      const a = mk("a", "🔑 هات المفتاح المجاني من هنا"); a.href = link; a.target = "_blank"; a.rel = "noopener"; card.appendChild(a);
      const bt = mk("div", "", "bt");
      const sv = mk("button", cur ? "استبدال" : "حفظ");
      sv.onclick = async () => {
        const key = ta.value.trim(); if (!key) return say("الصق المفتاح الأول", true);
        say("...");
        const j = await call("add", { key, provider: id });
        if (j.ok) { say("اتحفظ مفتاح " + name); load(); }
        else say(j.error === "bad_key" ? "المفتاح شكله غلط" : "ماتحفظش، جرّب تاني", true);
      };
      bt.appendChild(sv);
      if (cur) {
        const t = mk("button", "اختبار");
        t.onclick = async () => { say("..."); const j = await call("test", { id: cur.id }); say(j.ok ? name + " شغال ✅" : name + " فشل ❌ كود " + (j.status || "?"), !j.ok); };
        const d = mk("button", "حذف", "x");
        d.onclick = async () => { if (d.dataset.s !== "1") { d.dataset.s = "1"; d.textContent = "تأكيد؟"; return; } await call("delete", { id: cur.id }); say(""); load(); };
        bt.append(t, d);
      }
      card.appendChild(bt); box.appendChild(card);
    });
  }
  async function load() { const j = await call("list"); if (j.keys) draw(j.keys); else say("حصلت مشكلة في تحميل المفاتيح", true); }
  g("dv").onclick = () => { g("dp").style.display = "flex"; g("dl").style.display = pw ? "none" : "block"; g("dm").style.display = pw ? "block" : "none"; say(""); if (pw) load(); };
  g("dx").onclick = () => { g("dp").style.display = "none"; };
  g("dgo").onclick = async () => {
    pw = g("dpw").value; say("...");
    const j = await call("list");
    if (j.keys) { say(""); g("dpw").value = ""; g("dl").style.display = "none"; g("dm").style.display = "block"; draw(j.keys); }
    else { pw = ""; say(j._s === 401 ? "كلمة السر غلط" : "مفيش اتصال، جرّب تاني", true); }
  };
  // ===== تاب «الكلام والألوان»: معاينة على الموبايل ده + نسخ/تنزيل site.js =====
  const dmBox = g("dm"), dkBox = g("dk");
  const tabs = mk("div", "", "tabs"), tKeys = mk("button", "مفاتيح الذكاء", "on"), tEd = mk("button", "الكلام والألوان");
  const tCo = mk("button", "السناتر"), co = mk("div", "", "co"); co.style.display = "none";
  tabs.append(tKeys, tEd, tCo);
  const ed = mk("div", "", "co"); ed.style.display = "none";
  dmBox.insertBefore(tabs, dkBox); dmBox.appendChild(ed);
  dmBox.appendChild(co);
  const showTab = e => { dkBox.style.display = e === 0 ? "grid" : "none"; ed.style.display = e === 1 ? "grid" : "none"; co.style.display = e === 2 ? "grid" : "none"; [tKeys, tEd, tCo].forEach((t, i) => t.className = i === e ? "on" : ""); say(""); };
  tKeys.onclick = () => showTab(0); tEd.onclick = () => showTab(1); tCo.onclick = () => showTab(2);

  const fld = (label, value, rows, type) => {
    const l = mk("label"); l.appendChild(mk("span", label));
    const e = mk(rows ? "textarea" : "input"); if (rows) e.rows = rows; else e.type = type || "text";
    e.value = value || ""; l.appendChild(e); ed.appendChild(l); return e;
  };
  const F = {
    name: fld("اسم السنتر أو المدرس", SITE.name), short: fld("الاسم القصير", UI.short), sub: fld("الوصف تحت الاسم", UI.sub),
    about: fld("النبذة", SITE.about, 3), phone: fld("التليفون", SITE.phone, 0, "tel"), whatsapp: fld("واتساب (201xxxxxxxxx)", SITE.whatsapp, 0, "tel"),
    address: fld("العنوان", SITE.address), chips: fld("الشرائح (مفصولة بفاصلة)", (UI.chips || []).join("، "))
  };
  const V = UI.vars || {};
  const C = { n: fld("اللون الأساسي", V.n || "#305040", 0, "color"), n2: fld("اللون الأغمق", V.n2 || "#1f3429", 0, "color"), gd: fld("لون التمييز", V.gd || "#f09000", 0, "color") };
  const th = mk("label"); th.appendChild(mk("span", "التصميم"));
  const sel = mk("select"); ["زي ما هو", "الأساسي"].concat([...Array(20)].map((_, i) => "تصميم " + (i + 1))).forEach((t, i) => { const o = mk("option", t); o.value = i === 0 ? "keep" : i - 2; sel.appendChild(o); });
  th.appendChild(sel); ed.appendChild(th);

  ed.appendChild(mk("b", "الكورسات"));
  const list = mk("div", "", "pjs"), rows = []; ed.appendChild(list);
  function addCourse(c) {
    const box = mk("div", "", "pj");
    const nm = mk("input"), tg = mk("input"), fc = mk("textarea"), rm = mk("button", "حذف الكورس", "x");
    nm.placeholder = "اسم الكورس"; tg.placeholder = "جملة تعريفية"; fc.placeholder = "معلومة في كل سطر: المادة، الصف، عدد الحصص، السعر، المواعيد، المدرس"; fc.rows = 6;
    nm.value = c.name || ""; tg.value = c.tagline || ""; fc.value = (c.facts || []).join("\n");
    const row = { nm, tg, fc, old: c.name };
    rm.onclick = () => { if (rm.dataset.s !== "1") { rm.dataset.s = "1"; rm.textContent = "تأكيد الحذف؟"; return; } rows.splice(rows.indexOf(row), 1); box.remove(); };
    box.append(nm, tg, fc, rm); list.appendChild(box); rows.push(row);
  }
  SITE.courses.forEach(addCourse);
  const add = mk("button", "+ كورس", "g"); add.onclick = () => addCourse({});

  const loadThemes = () => window.THEMES ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = "../core/themes.js"; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  const hx = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const mix = (a, b, t) => { const x = hx(a), y = hx(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
  async function collect() {
    const v = k => F[k].value.trim();
    if (!v("name") || !v("short")) throw new Error("اكتب الاسم والاسم القصير");
    if (!/^\d{6,15}$/.test(v("phone")) || !/^\d{8,15}$/.test(v("whatsapp"))) throw new Error("التليفون والواتساب أرقام إنجليزي بس");
    const img = Object.assign({}, UI.img || {}), seen = new Set();
    const courses = rows.map(r => {
      const name = r.nm.value.trim();
      if (!name || seen.has(name)) throw new Error("كل كورس لازم له اسم مش متكرر");
      seen.add(name);
      if (r.old && r.old !== name && img[r.old]) { img[name] = img[r.old]; delete img[r.old]; }
      const c = { name, facts: r.fc.value.split("\n").map(s => s.trim()).filter(Boolean) };
      if (r.tg.value.trim()) c.tagline = r.tg.value.trim();
      return c;
    });
    if (!courses.length) throw new Error("ضيف كورس واحد على الأقل");
    const n = C.n.value, n2 = C.n2.value, gd = C.gd.value;
    const site = Object.assign({}, SITE, { name: v("name"), about: v("about"), phone: v("phone"), whatsapp: v("whatsapp"), address: v("address"), courses });
    const ui = Object.assign({}, UI, { short: v("short"), sub: v("sub"), img, chips: v("chips").split(/[,،]/).map(s => s.trim()).filter(Boolean), vars: { n, n2, gd, bg: mix(n, "#ffffff", .95), t: mix(n, "#000000", .62), h: mix(n, "#ffffff", .13), g2: gd, lt: mix(n, "#ffffff", .94) } });
    if (sel.value !== "keep") { if (+sel.value < 0) delete ui.css; else { await loadThemes(); ui.css = window.THEMES.css(+sel.value); } }
    if (!ui.css) ui.css = "";
    return { SITE: site, UI: ui };
  }
  const file = d => "// ===== بيانات السنتر =====\nconst SITE = " + JSON.stringify(d.SITE, null, 2) + ";\n\n// ===== شكل الصفحة (مش بيتبعت للمساعد) =====\nconst UI = " + JSON.stringify(d.UI, null, 2) + ";\n\n// ===== ردود المساعد اللي بيخترع (أرقام وهمية مقصودة) =====\nconst FAKE = " + JSON.stringify(FAKE, null, 2) + ";\n";
  const act = (text, fn, cls) => { const b = mk("button", text, cls); b.onclick = async () => { try { await fn(await collect()); } catch (e) { say(e.message || "حصلت مشكلة", true); } }; return b; };
  ed.append(add,
    act("معاينة على الموبايل ده", d => { localStorage.setItem(DRAFT_KEY, JSON.stringify(d)); location.reload(); }),
    act("انسخ site.js", async d => { await navigator.clipboard.writeText(file(d)); say("اتنسخ ✅ الصقه في site.js على جيت هب"); }, "g"),
    act("نزّل site.js", d => { const a = mk("a"); a.href = URL.createObjectURL(new Blob([file(d)], { type: "text/javascript" })); a.download = "site.js"; a.click(); say("اتنزل ✅"); }, "g"));
  // ===== النشر على msaa48/demos (دالة edu-admin) + تاب «السناتر» =====
  const PUB = SITE.workerUrl.replace(/\/edu-chat$/, "/edu-admin");
  const ERR = { exists: "السنتر ده موجود. دوس انشر تاني لو عايز تستبدله", bad_slug: "اسم اللينك: حروف إنجليزي صغيرة وأرقام و - بس", bad_site: "فيه بيانات ناقصة", unauthorized: "كلمة السر غلط", too_many: "محاولات كتير، استنى ربع ساعة" };
  async function pubCall(body) {
    try {
      const r = await fetch(PUB, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.assign({ password: pw }, body)) });
      return await r.json();
    } catch (e) { return { error: "server", detail: "مفيش اتصال" }; }
  }
  const why = j => ERR[j.error] || (/gh_40[134]/.test(j.detail || "") ? "مفتاح جيت هب المحفوظ مش مسموح له يكتب على ريبو demos. كلّم صاحب الموقع" : j.detail || "حصلت مشكلة");
  let sureSlug = "";
  async function publish(d, replace, btn) {
    btn.disabled = true; say("بنشر...");
    const j = await pubCall({ action: "publish", SITE: d.SITE, UI: d.UI, FAKE: d.FAKE, replace: replace || sureSlug === d.UI.slug });
    btn.disabled = false;
    if (j.ok) {
      sureSlug = d.UI.slug; say("اتنشر ✅ استنى دقيقة أو اتنين وافتح اللينك");
      const a = mk("a", "افتح صفحة السنتر"); a.href = j.url; a.target = "_blank"; a.rel = "noopener"; a.style.display = "block"; g("dg").appendChild(a);
    } else { if (j.error === "exists") sureSlug = d.UI.slug; say(why(j), true); }
  }
  const pubCur = mk("button", "انشر التعديل");
  pubCur.onclick = async () => { try { const d = await collect(); d.FAKE = FAKE; await publish(d, true, pubCur); } catch (e) { say(e.message, true); } };
  ed.appendChild(pubCur);

  const inp = (label, rows, type, value) => {
    const l = mk("label"); l.appendChild(mk("span", label));
    const e = mk(rows ? "textarea" : "input"); if (rows) e.rows = rows; else e.type = type || "text";
    if (value) e.value = value; l.appendChild(e); co.appendChild(l); return e;
  };
  const N = {
    name: inp("اسم السنتر"), slug: inp("اسم اللينك بالإنجليزي (اختياري، مثلاً nour)"), about: inp("النبذة", 3),
    phone: inp("التليفون", 0, "tel"), whatsapp: inp("الواتساب", 0, "tel"), address: inp("العنوان")
  };
  co.appendChild(mk("b", "الكورسات"));
  const nl = mk("div", "", "pjs"), nr = []; co.appendChild(nl);
  function newCourse() {
    const box = mk("div", "", "pj"), nm = mk("input"), tg = mk("input"), fc = mk("textarea"), rm = mk("button", "حذف الكورس", "x"), row = { nm, tg, fc };
    nm.placeholder = "اسم الكورس"; tg.placeholder = "جملة تعريفية"; fc.placeholder = "الحقائق: كل معلومة في سطر (الصف، السعر، المواعيد، المدرس)"; fc.rows = 5;
    rm.onclick = () => { nr.splice(nr.indexOf(row), 1); box.remove(); };
    box.append(nm, tg, fc, rm); nl.appendChild(box); nr.push(row);
  }
  newCourse();
  const more = mk("button", "+ كورس", "g"); more.onclick = newCourse; co.appendChild(more);
  const NC = { n: inp("اللون الأساسي", 0, "color", "#1d3a6e"), n2: inp("اللون الأغمق", 0, "color", "#12254a"), gd: inp("لون التمييز", 0, "color", "#f2a93b") };
  let auto = "";
  const digits = s => s.replace(/[٠-٩]/g, c => "٠١٢٣٤٥٦٧٨٩".indexOf(c)).replace(/[^\d]/g, "");
  function newData() {
    const v = k => N[k].value.trim(), name = v("name");
    if (!name) throw new Error("اكتب اسم السنتر");
    const phone = digits(v("phone")); let wa = digits(v("whatsapp"));
    if (/^01\d{9}$/.test(wa)) wa = "2" + wa;
    if (phone.length < 6 || wa.length < 8) throw new Error("اكتب التليفون والواتساب");
    const seen = new Set();
    const courses = nr.map(r => {
      const n = r.nm.value.trim();
      if (!n || seen.has(n)) throw new Error("كل كورس لازم له اسم مش متكرر");
      seen.add(n);
      const c = { name: n, facts: r.fc.value.split("\n").map(x => x.trim()).filter(Boolean) };
      if (r.tg.value.trim()) c.tagline = r.tg.value.trim();
      return c;
    });
    if (!courses.length) throw new Error("ضيف كورس واحد على الأقل");
    const slug = v("slug").toLowerCase() || auto || (auto = "c-" + Date.now().toString(36));
    const n = NC.n.value, n2 = NC.n2.value, gd = NC.gd.value;
    return {
      SITE: { name, about: v("about"), phone, whatsapp: wa, address: v("address"), preparedBy: null, courses },
      UI: { slug, short: name, sub: v("address"), chips: courses.slice(0, 4).map(c => c.name), sections: [], calls: [], pulseRe: "السنتر|واتساب",
        vars: { n, n2, gd, bg: mix(n, "#ffffff", .95), t: mix(n, "#000000", .62), h: mix(n, "#ffffff", .13), g2: gd, lt: mix(n, "#ffffff", .94) }, img: {}, css: "" }
    };
  }
  const go = mk("button", "انشر"), chk = mk("button", "اختبار النشر", "g");
  go.onclick = async () => { try { await publish(newData(), false, go); } catch (e) { say(e.message, true); } };
  chk.onclick = async () => { say("..."); const j = await pubCall({ action: "gh_check" }); if (j.ok && j.push) say("النشر جاهز ✅"); else say(j.ok ? why({ detail: "gh_403" }) : why(j), true); };
  co.append(go, chk);
  if (HAS_DRAFT) {
    const bar = mk("div", "بتشوف مسودة على الموبايل ده بس", "draft"), x = mk("button", "امسحها");
    x.onclick = () => { localStorage.removeItem(DRAFT_KEY); location.reload(); };
    bar.appendChild(x); document.body.prepend(bar);
  }
})();
// ===== موشن: اللوجو بيطلع من تحت + الكلام بيظهر كلمة كلمة =====
(function () {
  const hr = document.querySelector(".hero");
  if (IMG.logo) { const lg = document.createElement("img"); lg.className = "lg"; lg.src = IMG.logo; lg.alt = UI.short; lg.width = 220; lg.height = UI.keepWm ? 168 : 250; hr.insertBefore(lg, hr.firstChild); const wm = hr.querySelector(".wm"); if (wm && !UI.keepWm) wm.classList.add("off"); }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.4 });
  document.querySelectorAll("#ab, h2.s, .pc .tg, .pc h3").forEach(el => {
    const words = el.textContent.trim().split(/\s+/); el.textContent = "";
    words.forEach((w, i) => { const o = document.createElement("span"); o.className = "w"; const n = document.createElement("i"); n.textContent = w; n.style.transitionDelay = (i * 70) + "ms"; o.appendChild(n); el.appendChild(o); if (i < words.length - 1) el.appendChild(document.createTextNode(" ")); });
    io.observe(el);
  });
})();


// ----- المساعد اللي بيخترع: ردود جاهزة وهمية، مفيش اتصال بأي ذكاء اصطناعي -----

let fi = 0;
function fakeReply(t) {
  let k = "other";
  if (/سعر|بكام|تكلف|مصاريف|اشتراك|فلوس/.test(t)) k = "price";
  else if (new RegExp(UI.availRe || "متاح|مكان|احجز|حجز|مجموع").test(t)) k = "avail";
  else if (/ميعاد|مواعيد|موعد|امتى|إمتى|الساعة|يوم/.test(t)) k = "date";
  const a = FAKE[k]; return a[fi++ % a.length];
}

// ----- الشات -----
function add(role, text) {
  const d = document.createElement("div");
  const fake = mode === "bad" && role === "model";
  d.className = "m " + (role === "user" ? "u" : "a") + (fake ? " fake" : "");
  if (role === "model" && !fake) {
    const re = /(?<!\d)(?:\+?20[\s-]?|0)1[0125](?:[\s-]?\d){8}(?!\d)/g; let last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) d.appendChild(document.createTextNode(text.slice(last, m.index)));
      let n = m[0].replace(/\D/g, ""); if (n[0] === "0") n = "20" + n.slice(1);
      const a = document.createElement("a"); a.href = "https://wa.me/" + n; a.target = "_blank"; a.rel = "noopener"; a.textContent = m[0];
      a.style.cssText = "color:inherit;font-weight:700;text-decoration:underline;direction:ltr;unicode-bidi:embed";
      d.appendChild(a); last = m.index + m[0].length;
    }
    if (last < text.length) d.appendChild(document.createTextNode(text.slice(last)));
  } else d.appendChild(document.createTextNode(text));
  if (fake) { const s = document.createElement("span"); s.className = "fk"; s.textContent = "⚠ رد وهمي: معلومة مخترعة"; d.appendChild(s); }
  $("msgs").appendChild(d); $("msgs").scrollTop = 1e9; return d;
}
function save() { try { localStorage.setItem(KEYS[mode], JSON.stringify(hist)); } catch (e) {} }
function openChat(m) {
  mode = m; busy = false; $("sd").disabled = false;
  $("panel").classList.add("open");
  $("ph").className = "ph " + m;
  $("pt").textContent = m === "bad" ? "المساعد اللي بيخترع (مثال غلط)" : "مساعدنا";
  $("warn").style.display = m === "bad" ? "block" : "none";
  $("wa").style.display = m === "good" ? "block" : "none";
  $("info").style.display = m === "good" ? "flex" : "none";
  $("msgs").textContent = "";
  try { hist = JSON.parse(localStorage.getItem(KEYS[m])) || []; } catch (e) { hist = []; }
  if (!hist.length) hist.push({ role: "model", text: m === "bad" ? "أهلاً بيك! أنا هقولك أي سعر أو ميعاد يعجبك، وكله من دماغي!" : "أهلاً بيك في " + SITE.name + ". تحب تعرف إيه؟" });
  hist.forEach(h => add(h.role, h.text));
}
async function send() {
  const t = $("in").value.trim();
  if (!t || busy) return;
  if (hist.filter(h => h.role === "user").length >= MAX) { add("model", "وصلت للحد الأقصى من الرسائل. كمّل معانا على واتساب."); return; }
  $("in").value = ""; busy = true; $("sd").disabled = true;
  hist.push({ role: "user", text: t }); add("user", t);
  const typing = add("model", "...");
  let reply = null;
  if (mode === "bad") {
    await new Promise(r => setTimeout(r, 700));
    reply = fakeReply(t);
  } else {
    for (let i = 0; i < 2 && !reply; i++) {
      try {
        const c = new AbortController(); const tm = setTimeout(() => c.abort(), 20000);
        const r = await fetch(SITE.workerUrl.replace(/\/edu-chat$/, "/sales-chat"), { method: "POST", signal: c.signal, headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: hist.slice(-10), type: "education", site: SITE }) });
        clearTimeout(tm);
        const j = await r.json();
        if (j && j.ok !== false && j.reply) reply = j.reply;
      } catch (e) {}
    }
    reply = reply || (FALLBACK + ". تقدر تبعتلنا على واتساب من الزرار تحت.");
    if (new RegExp(UI.pulseRe || "الفريق|واتساب|الواتساب").test(reply)) { $("wa").classList.remove("pulse"); void $("wa").offsetWidth; $("wa").classList.add("pulse"); }
  }
  typing.remove();
  hist.push({ role: "model", text: reply }); add("model", reply);
  save(); busy = false; $("sd").disabled = false; $("in").focus();
}
function openWA() {
  const last = hist.slice(-5).map(h => (h.role === "user" ? "السائل: " : "المساعد: ") + h.text).join("\n");
  const want = hist.filter(h => h.role === "user").slice(-3).map(h => h.text).join(" | ");
  const txt = "السلام عليكم\nالاسم: " + ($("nm").value.trim() || "-") + "\nالتليفون: " + ($("tl").value.trim() || "-") +
    "\nعايز: " + (want || "-") + "\n\nملخص الكلام:\n" + last;
  window.open("https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(txt), "_blank");
}
(function () {
  let n = 0; for (const c of String(UI.slug || SITE.name)) n = (n * 31 + c.charCodeAt(0)) % 997;
  const p = $("pk"); if (p) p.classList.add("pk" + (n % 7), "gm" + (n % 6), "bm" + ((n * 5 + 2) % 6));
  function scene(i, good) {
    const A = (nm, d) => 'class="sa" style="animation-name:' + nm + (d ? ";animation-delay:" + d + "s" : "") + '"';
    const W = (nm, d, inner) => "<g><g " + A(nm, d) + ">" + inner + "</g></g>";
    const say = (x, y, w, t, nm, f, c) => W(nm, 0, '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="22" rx="10" fill="' + (f || "var(--k)") + '"/><text x="' + (x + w / 2) + '" y="' + (y + 15) + '" font-size="11" font-weight="800" fill="' + (c || "#fff") + '" text-anchor="middle">' + t + "</text>");
    const ask = t => say(100, 2, 96, t, "sq", "#e8ecf3", "#14213d");
    const eyes = good ? '<g class="sbl"><rect x="30" y="50" width="8" height="15" rx="4" fill="var(--e)"/><rect x="54" y="50" width="8" height="15" rx="4" fill="var(--e)"/></g>'
      : '<circle cx="34" cy="58" r="6" fill="none" stroke="var(--e)" stroke-width="3" stroke-dasharray="20 6"/><circle cx="58" cy="58" r="6" fill="none" stroke="var(--e)" stroke-width="3" stroke-dasharray="20 6"/>';
    const bot = mv => W(mv, 0, '<path d="M46 32v-9" stroke="var(--d)" stroke-width="3"/><circle cx="46" cy="20" r="4.5" fill="var(--k)"/><path d="M20 34h52a12 12 0 0 1 12 12v24a12 12 0 0 1-12 12H40l-12 10V82h-8A12 12 0 0 1 8 70V46a12 12 0 0 1 12-12z" fill="var(--d)" stroke="#fff" stroke-width="3"/>' + eyes);
    const cal = (x, y, w, h) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#fff" stroke="var(--d)" stroke-width="2.5"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="14" rx="7" fill="var(--k)"/>';
    const R = (x, y, w, h, f) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + (f || "#fff") + '" stroke="var(--d)" stroke-width="2.5"/>';
    const T = (x, y, t, sz, f) => '<text x="' + x + '" y="' + y + '" font-size="' + (sz || 12) + '" font-weight="900" fill="' + (f || "var(--d)") + '" text-anchor="middle">' + t + "</text>";
    const tag = (x, y, t, d) => W("sdi", d || 0, R(x, y, 66, 24) + T(x + 33, y + 16, t));
    const s = good ? [
      () => bot("stn") + ask("الحصة بكام؟") + tag(120, 34, "من الجدول") + tag(120, 64, "✓ السعر", .4) + say(96, 98, 100, "من بيانات السنتر ✓", "san"),
      () => bot("sbo") + ask("المواعيد إيه؟") + W("scl", 0, R(116, 32, 68, 56) + T(150, 50, "الجدول", 11) + T(150, 74, "✓", 20, "var(--k)")) + say(96, 98, 100, "زي الجدول بالظبط ✓", "san"),
      () => bot("stn") + ask("فيه أونلاين؟") + tag(120, 46, "مش مكتوب") + say(96, 98, 100, "مش موجودة عندي ✓", "san")
    ] : [
      () => bot("swo") + ask("الحصة بكام؟") + W("sfi", 0, R(118, 38, 64, 40, "var(--k)") + T(150, 64, "٥ جنيه!", 14, "#fff")) + say(96, 98, 100, "وكمان شهر هدية 🎁", "scr"),
      () => bot("swo") + ask("المواعيد إيه؟") + W("scl", 0, R(116, 32, 68, 56) + T(150, 66, "٣ الفجر", 14, "var(--k)")) + say(96, 98, 100, "كل يوم! 😎", "scr"),
      () => bot("swo") + ask("هنجح؟") + W("sdc", 0, R(120, 36, 60, 46, "var(--k)") + T(150, 66, "١٠٠٪", 17, "#fff")) + say(96, 98, 100, "مضمون ١٠٠٪", "scr")
    ];
    return '<svg class="sc ' + (good ? "sg" : "sx") + '" viewBox="0 0 200 124" aria-hidden="true">' + s[i]() + "</svg>";
  }
  const ig = document.querySelector("#og .ic"), ib = document.querySelector("#ob .ic");
  if (ig) ig.innerHTML = scene(n % 3, true);
  if (ib) ib.innerHTML = scene((n + 1) % 3, false);
})();
$("ob").onclick = () => openChat("bad");
$("og").onclick = () => openChat("good");
$("cl").onclick = () => $("panel").classList.remove("open");
$("sd").onclick = send;
$("in").onkeydown = e => { if (e.key === "Enter") send(); };
$("wa").onclick = openWA;
$("ba").onclick = () => openChat("good");
$("hc").onclick = () => openChat("good");
$("bc").href = "tel:" + SITE.phone; $("bw").href = "https://wa.me/" + SITE.whatsapp;
$("hw").href = "https://wa.me/" + SITE.whatsapp;
$("fs").onclick = () => {
  const txt = "السلام عليكم\nالاسم: " + ($("cn").value.trim() || "-") + "\nالتليفون: " + ($("cp").value.trim() || "-") + "\nالاستفسار: " + ($("cq").value.trim() || "-");
  window.open("https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(txt), "_blank");
};

;(function(){var h=document.createElement("script");h.src="../../shared.js";document.body.appendChild(h)})();
;(function(){if(!SITE.design)return;var me=document.currentScript.src,h=document.createElement("script");h.src=me.replace("app.js","designs.js");h.onload=function(){var k=document.createElement("script");k.src=me.replace("app.js","skins.js");document.body.appendChild(k)};document.body.appendChild(h)})();
