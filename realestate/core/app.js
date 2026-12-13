const TPL = "</head>\n<body>\n<div class=\"demo\" id=\"demo\"></div>\n<div class=\"nav\">{{LOGO}}<a href=\"#pj0\">مشروعاتنا</a><a href=\"#ct\">تواصل</a></div>\n<section class=\"hero\">\n  {{WM}}{{MOTTO}}\n  <p id=\"ab\"></p>\n  <button class=\"btn\" id=\"hc\">اسأل المساعد</button> <a class=\"btn o\" id=\"hw\" target=\"_blank\" rel=\"noopener\">واتساب</a>\n  <div class=\"chips\">{{CHIPS}}</div>\n</section>\n<main>\n  <section class=\"vid\" id=\"vd\"><img alt=\"لقطات من مشروعات {{SHORT}}\" width=\"200\" height=\"115\" loading=\"lazy\" decoding=\"async\"></section>\n  <h2 class=\"s\" id=\"pj0\">{{PJT}}</h2><div id=\"pj\"></div>{{SECTIONS}}\n  <section class=\"pick\" id=\"pk\">\n    <h2>جرّب الفرق</h2>\n    <div class=\"grid\">\n      <button class=\"opt good\" id=\"og\"><i class=\"ic\"></i><b>مساعدنا</b><small>بيرد من بيانات الشركة بس</small><em class=\"go\">جرّبه</em></button>\n      <button class=\"opt bad\" id=\"ob\"><i class=\"ic\"></i><b>مساعد بيخترع</b><small>أسعار ومواعيد من دماغه</small><span class=\"tag\">⚠ مثال غلط · وهمي</span></button>\n    </div>\n  </section>\n  <section class=\"contact\" id=\"ct\">\n    <h2 style=\"margin-bottom:8px\">تواصل معنا</h2>\n    <p id=\"ad\" style=\"margin-bottom:10px\"></p>\n    <input id=\"cn\" placeholder=\"الاسم\" autocomplete=\"name\">\n    <input id=\"cp\" placeholder=\"رقم التليفون\" inputmode=\"tel\" autocomplete=\"tel\">\n    <textarea id=\"cq\" rows=\"3\" placeholder=\"الاستفسار\"></textarea>\n    <button class=\"btn wa\" id=\"fs\" style=\"width:100%\">ابعت على واتساب</button>\n    <p style=\"margin-top:8px;font-size:.8rem;opacity:.8\">الرسالة بتتفتح على واتساب الشركة وإنت اللي بتبعتها.</p>\n    <a class=\"btn o\" id=\"ca\" style=\"margin-top:10px\">اتصل بنا</a>{{CALLS}}<a id=\"wl\" style=\"display:none\"></a>\n  </section>\n  <div style=\"text-align:center;padding:4px 0 14px\"><button id=\"dv\" aria-label=\"dev\">⚙</button></div>\n</main>\n<div class=\"bar\"><a class=\"c\" id=\"bc\">اتصل</a><a class=\"w\" id=\"bw\" target=\"_blank\" rel=\"noopener\">واتساب</a><button class=\"a\" id=\"ba\">اسأل المساعد</button></div>\n\n<div id=\"dp\" role=\"dialog\">\n  <div class=\"dh\"><b>لوحة المطوّر: مفاتيح الذكاء الاصطناعي</b><button id=\"dx\" aria-label=\"إغلاق\">×</button></div>\n  <div class=\"db\">\n    <div id=\"dl\">\n      <input id=\"dpw\" type=\"password\" placeholder=\"كلمة السر\" autocomplete=\"current-password\">\n      <button class=\"btn\" id=\"dgo\" style=\"margin-top:10px;width:100%\">دخول</button>\n    </div>\n    <div id=\"dm\" style=\"display:none\">\n      <div id=\"dk\" style=\"display:grid;gap:8px\"></div>\n    </div>\n    <div class=\"msg\" id=\"dg\"></div>\n  </div>\n</div>\n\n<div id=\"panel\" role=\"dialog\">\n  <div class=\"ph good\" id=\"ph\"><b id=\"pt\"></b><button id=\"cl\" aria-label=\"إغلاق\">×</button></div>\n  <div id=\"warn\">⚠ ده مثال لنظام غلط: الأسعار والمواعيد اللي بيقولها وهمية ومش أسعار {{OF}}. الشركة ماقالتش أي حاجة منها.</div>\n  <div id=\"msgs\"></div>\n  <div class=\"pf\">\n    <div class=\"row\" id=\"info\">\n      <input id=\"nm\" placeholder=\"اسمك (اختياري)\" autocomplete=\"name\">\n      <input id=\"tl\" placeholder=\"تليفونك (اختياري)\" inputmode=\"tel\" autocomplete=\"tel\">\n    </div>\n    <div class=\"row\">\n      <input id=\"in\" placeholder=\"اكتب سؤالك...\">\n      <button class=\"btn\" id=\"sd\">إرسال</button>\n    </div>\n    <button class=\"btn wa\" id=\"wa\">ابعت على واتساب</button>\n  </div>\n</div>";
// ===== القالب المشترك لكل الشركات: متعدلش هنا عشان شركة واحدة =====
// بيانات الشركة في <فولدر الشركة>/site.js (SITE + UI + FAKE) والصور في <فولدر الشركة>/img/
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const rs = document.documentElement.style;
  Object.entries(UI.vars || {}).forEach(([k, v]) => rs.setProperty("--" + k, v));
  if (UI.css) { const st = document.createElement("style"); st.textContent = UI.css; document.head.appendChild(st); }
  const L = UI.ltr ? ' dir="ltr"' : "";
  const V = {
    SHORT: esc(UI.short),
    OF: esc(UI.of || ("شركة " + UI.short)),
    LOGO: '<div class="logo"' + (UI.ltr ? ' dir="ltr" style="text-align:right"' : "") + ">" + esc(UI.short) + "<small" + (UI.ltr ? ' dir="rtl"' : "") + ">" + esc(UI.sub) + "</small></div>",
    WM: '<div class="wm"' + L + ">" + esc(UI.short) + "</div>",
    MOTTO: SITE.motto ? '\n  <p id="mt" dir="ltr" style="letter-spacing:.14em;font-size:.78rem;font-weight:700;color:var(--gd);margin:2px 0 6px"></p>' : "",
    CHIPS: (UI.chips || []).map(c => "<span>" + esc(c) + "</span>").join(""),
    PJT: esc(UI.projectsTitle || "مشروعاتنا"),
    SECTIONS: (UI.sections || []).map((x, i) => '\n  <h2 class="s">' + esc(x.title) + "</h2>" + (x.cards ? '<div id="sx' + i + '"></div>' : '<div class="pr" id="sx' + i + '"></div>')).join(""),
    CALLS: (UI.calls || []).map((c, i) => ' <a class="btn o" id="cx' + i + '" style="margin-top:10px">' + esc(c.label) + "</a>").join("")
  };
  document.body.insertAdjacentHTML("afterbegin", TPL.replace(/\{\{(\w+)\}\}/g, (x, k) => V[k]));
})();
// الصور: كل صورة مربوطة باسم مشروعها بالظبط في UI.img
const IMG = {};
Object.entries(UI.img || {}).forEach(([k, f]) => {
  const known = ["hero", "logo", "clip"].includes(k) || [].concat(SITE.projects || [], ...(UI.sections || []).filter(x => x.cards).map(x => SITE[x.cards] || [])).some(p => p.name === k);
  if (known) IMG[k] = f; else console.warn("صورة مش مربوطة بأي مشروع:", k);
});
const $ = id => document.getElementById(id);
const FALLBACK = "معلومة زي دي محتاج حد من الفريق يأكدها لك";
const MAX = 30;
const KEYS = { bad: UI.slug + "_demo_bad_v1", good: UI.slug + "_demo_good_v1" };
let mode = null, hist = [], busy = false;

// ----- عرض الصفحة من SITE -----
$("demo").textContent = "نموذج تجريبي من إعدادي" + (SITE.preparedBy ? " (" + SITE.preparedBy + ")" : "") + "، مش تابع لشركة " + UI.short + " ولا معتمد منها.";
document.body.insertBefore($("demo"), document.querySelector(".bar")); // تنبيه "نموذج تجريبي" في آخر الصفحة
$("ab").textContent = SITE.about; $("ad").textContent = SITE.address;
$("ca").href = "tel:" + SITE.phone; $("wl").href = "https://wa.me/" + SITE.whatsapp;
// صورة بديلة بألوان الشركة للمشروع اللي لسه من غير صورة (رسمة مبنى مش صورة حقيقية)
function ph() {
  const v = UI.vars || {}, a = v.n || "#305040", b = v.n2 || "#1f3429", g = v.gd || "#d8a848";
  let w = ""; [[150, 130, 90, 220], [250, 90, 110, 260], [370, 170, 70, 180]].forEach(r => { for (let y = r[1] + 20; y < r[1] + r[3] - 30; y += 34) for (let x = r[0] + 14; x < r[0] + r[2] - 18; x += 30) w += '<rect x="' + x + '" y="' + y + '" width="14" height="18"/>'; });
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 420"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs><rect width="560" height="420" fill="url(#g)"/><g fill="' + g + '" fill-opacity=".9"><rect x="150" y="130" width="90" height="220"/><rect x="250" y="90" width="110" height="260"/><rect x="370" y="170" width="70" height="180"/><rect x="100" y="350" width="360" height="6"/></g><g fill="' + b + '">' + w + '</g></svg>';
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
cards(SITE.projects, "pj");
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
  const ADMIN = SITE.workerUrl.replace(/\/chat$/, "/admin");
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
  // ===== تاب «الشركات»: فورم نشر شركة جديدة في الريبو (بيستخدم co_publish) =====
  const dmBox = g("dm"), dkBox = g("dk");
  const tabsBar = mk("div", "", "tabs");
  const tKeys = mk("button", "مفاتيح الذكاء", "on"), tCo = mk("button", "الشركات");
  tabsBar.append(tKeys, tCo);
  const coBox = mk("div", "", "co"); coBox.style.display = "none";
  dmBox.insertBefore(tabsBar, dkBox); dmBox.appendChild(coBox);
  const dTitle = document.querySelector("#dp .dh b");
  let coBuilt = false;
  function showTab(t) {
    const c = t === "co";
    dkBox.style.display = c ? "none" : "grid"; coBox.style.display = c ? "grid" : "none";
    tKeys.className = c ? "" : "on"; tCo.className = c ? "on" : "";
    dTitle.textContent = c ? "لوحة المطوّر: الشركات" : "لوحة المطوّر: مفاتيح الذكاء الاصطناعي";
    say("");
    if (c && !coBuilt) { coBuilt = true; buildCo(); }
  }
  tKeys.onclick = () => showTab("keys"); tCo.onclick = () => showTab("co");

  // ألوان: n, n2, gd من المستخدم، والباقي بيتحسب
  const hx = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const toHex = a => "#" + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
  const mixc = (a, b, t) => { const x = hx(a), y = hx(b); return toHex(x.map((v, i) => v + (y[i] - v) * t)); };
  const deriveVars = (n, n2, gd) => ({ n, n2, gd, bg: mixc(n, "#ffffff", 0.95), t: mixc(n, "#000000", 0.62), h: mixc(n, "#ffffff", 0.13), g2: gd, lt: mixc(n, "#ffffff", 0.94) });

  // ضغط الصورة على الموبايل: WebP (ولو المتصفح مش بيدعمه: JPEG، واللوجو PNG عشان الشفافية)
  async function pack(file, maxW, q, alpha) {
    const url = URL.createObjectURL(file);
    try {
      const im = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
      const w = Math.min(maxW, im.naturalWidth), h = Math.round(im.naturalHeight * w / im.naturalWidth);
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      const x = c.getContext("2d");
      if (!alpha) { x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); }
      x.drawImage(im, 0, 0, w, h);
      const toB = (t, qq) => new Promise(r => c.toBlob(r, t, qq));
      let b = await toB("image/webp", q), ext = "webp";
      if (!b || b.type !== "image/webp") {
        if (alpha) { b = await toB("image/png"); ext = "png"; } else { b = await toB("image/jpeg", q); ext = "jpeg"; }
      }
      if (!b) throw new Error("blob");
      const b64 = await new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(",")[1]); f.onerror = no; f.readAsDataURL(b); });
      return { ext, b64, kb: Math.round(b.size / 1024), prev: URL.createObjectURL(b) };
    } finally { URL.revokeObjectURL(url); }
  }

  // خانة صورة: اختيار + ضغط + معاينة. بترجّع { el, get() }
  function imgPicker(label, maxW, q, alpha) {
    const wrap = mk("div", "", "ip"); let val = null;
    const fi = mk("input"); fi.type = "file"; fi.accept = "image/*";
    const info = mk("div", "", "inf"); const pv = mk("img", "", "pv"); pv.style.display = "none"; pv.alt = "";
    const rm = mk("button", "شيل الصورة", "x"); rm.style.display = "none";
    fi.onchange = async () => {
      const f = fi.files && fi.files[0]; if (!f) return;
      info.textContent = "بضغط الصورة...";
      try {
        const r = await pack(f, maxW, q, alpha);
        val = r; pv.src = r.prev; pv.style.display = "block"; rm.style.display = "inline-block";
        info.textContent = "✅ اتضغطت " + r.kb + " ك.ب (" + r.ext + ")";
      } catch (e) { val = null; info.textContent = "❌ الصورة ماتفتحتش، جرّب صورة تانية"; }
    };
    rm.onclick = () => { val = null; fi.value = ""; pv.style.display = "none"; rm.style.display = "none"; info.textContent = ""; };
    wrap.append(mk("b", label), fi, info, pv, rm);
    return { el: wrap, get: () => val };
  }

  const fld = (label, el, ltr) => { const l = mk("label"); l.appendChild(mk("span", label)); if (ltr) el.classList.add("l"); l.appendChild(el); return l; };
  const inp = (ph, type) => { const e = mk("input"); e.type = type || "text"; if (ph) e.placeholder = ph; return e; };
  const area = (ph, rows) => { const e = mk("textarea"); e.rows = rows || 2; if (ph) e.placeholder = ph; return e; };

  function buildCo() {
    const SGL = ["تلقائي", "بيدوّر في ملفات الشركة", "بيرد على 30 رسالة", "بيحجز ميعاد معاينة", "مساحة القطعة", "جدول التقسيط", "موقع المشروع", "بيحوّلك للفريق", "عدد الأدوار", "المميزات (جراج)", "مقارنة وحدتين", "ترخيص الشركة", "أحجام الوحدات", "بيرد الساعة ٣ الفجر"], SBL = ["تلقائي", "بيرمي زهر يخترع سعر", "ميعاد مش موجود", "الملفات بتقع منه", "خصم وهمي", "تسليم بكرة", "رقم تليفون متخترع", "ضمان ١٠٠ سنة", "المشروع على القمر", "حمام سباحة وهمي", "سعرين متضاربين", "رقم ترخيص متخترع", "مساحة بتكبر", "بيكتب ومابيردش"];
    const sel = L => { const s = document.createElement("select"); L.forEach((x, i) => { const o = document.createElement("option"); o.value = i ? i - 1 : ""; o.textContent = x; s.appendChild(o); }); return s; };
    const F = {
      slug: inp("مثال: nile-group", "text"), sg: sel(SGL), sb: sel(SBL), name: inp("اسم الشركة بالكامل"), short: inp("الاسم القصير (اللي في اللوجو)"), sub: inp("الوصف الصغير تحت اللوجو"),
      about: area("نبذة قصيرة عن الشركة", 3), phone: inp("01xxxxxxxxx", "tel"), phone2: inp("اختياري", "tel"), wa: inp("201xxxxxxxxx", "tel"),
      addr: inp("العنوان"), chips: inp("الشرائح مفصولة بفاصلة: مشروع 1، 17 فدان، ...")
    };
    F.slug.autocapitalize = "none"; F.slug.autocomplete = "off"; F.slug.maxLength = 30;
    const col = (v) => { const e = inp("", "color"); e.value = v; return e; };
    const C = { n: col("#305040"), n2: col("#1f3429"), gd: col("#F09000") };
    const logo = imgPicker("اللوجو (اختياري، يفضل PNG شفاف)", 440, 0.8, true);
    const hero = imgPicker("صورة الهيرو (اختياري)", 900, 0.6, false);
    const list = mk("div", "", "pjs"); const pjs = [];
    const res = mk("div", "", "rs");
    const pub = mk("button", "انشر"); const chk = mk("button", "اختبار الربط بجيت هب", "g");
    let overOk = "";

    function addProject() {
      const P = { name: inp("اسم المشروع"), tag: inp("سطر تعريفي (tagline)"), facts: area("معلومات المشروع، كل معلومة في سطر", 4), pay: inp("شروط الدفع (اختياري)"), del: inp("التسليم (اختياري)"), img: imgPicker("صورة المشروع", 560, 0.72, false) };
      const box = mk("div", "", "pj");
      const rmb = mk("button", "حذف المشروع", "x");
      box.append(fld("اسم المشروع", P.name), fld("سطر تعريفي", P.tag), fld("المعلومات (سطر لكل معلومة)", P.facts), fld("شروط الدفع (بتظهر في الكارت بس، المساعد مابيشوفهاش)", P.pay), fld("التسليم (بيظهر في الكارت بس)", P.del), P.img.el, rmb);
      rmb.onclick = () => { if (rmb.dataset.s !== "1") { rmb.dataset.s = "1"; rmb.textContent = "تأكيد الحذف؟"; return; } const i = pjs.indexOf(P); if (i > -1) pjs.splice(i, 1); box.remove(); };
      pjs.push(P); list.appendChild(box);
    }
    const addb = mk("button", "+ مشروع", "g"); addb.onclick = addProject;
    addProject();

    coBox.append(
      mk("b", "بيانات الشركة"),
      fld("slug (حروف إنجليزي صغيرة وأرقام وشرطة، 2 لـ 30) وهو اسم الفولدر واللينك", F.slug, true),
      fld("اسم الشركة", F.name), fld("الاسم القصير", F.short), fld("الوصف الصغير", F.sub), fld("نبذة (about)", F.about),
      fld("التليفون", F.phone, true), fld("تليفون تاني (اختياري)", F.phone2, true), fld("واتساب (بالصيغة الدولية، من غير + )", F.wa, true),
      fld("العنوان", F.addr), fld("الشرائح", F.chips),
      fld("قصة «مساعدنا» في «جرّب الفرق»", F.sg), fld("قصة «مساعد بيخترع»", F.sb),
      mk("b", "الألوان"));
    const cr = mk("div", "", "cl"); cr.append(fld("الأساسي", C.n), fld("الأغمق", C.n2), fld("التمييز", C.gd)); coBox.appendChild(cr);
    // ----- اختيار التصميم: معاينة حيّة مصغّرة لكل تصميم ببيانات الشركة اللي كتبتها -----
    let chosen = -1; const thWrap = mk("div", "", "ths"), prev = mk("button", "عاين التصاميم واختار", "g");
    const ov = mk("div", "", "ov"), ovf = mk("iframe"), ovx = mk("button", "إغلاق", "x"); ov.style.display = "none"; ov.append(ovx, ovf); document.body.appendChild(ov); ovx.onclick = () => { ov.style.display = "none"; ovf.srcdoc = ""; };
    const loadThemes = () => window.THEMES ? Promise.resolve() : new Promise((ok, no) => { const sc = document.createElement("script"); sc.src = "../core/themes.js"; sc.onload = ok; sc.onerror = no; document.head.appendChild(sc); });
    const pdoc = (b, css) => {
      const im = {}; b.images.forEach(i => { im[i.key] = "data:image/" + i.ext + ";base64," + i.b64; });
      const j = o => JSON.stringify(o).replace(/</g, "\\u003c"), base = new URL("../core/", location.href).href;
      return '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=360"><link rel="stylesheet" href="' + base + 'app.css"><script>const SITE=' + j(Object.assign({ workerUrl: "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat" }, b.SITE)) + ',UI=' + j(Object.assign({}, b.UI, { img: im, css: css, slug: "preview" })) + ',FAKE={};<\/script></head><body><script src="' + base + 'app.js"><\/script></body></html>';
    };
    prev.onclick = async () => {
      const b = collect(true); if (!b) return; say("بحمّل التصاميم...");
      try { await loadThemes(); } catch (e) { return say("مقدرتش أحمّل التصاميم، جرّب تاني", true); }
      say("اضغط على التصميم عشان تختاره، و🔍 عشان تكبّره"); thWrap.textContent = ""; chosen = -1;
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const f = e.target.firstChild; if (!f.srcdoc) f.srcdoc = pdoc(b, THEMES.css(+e.target.dataset.i)); io.unobserve(e.target); } }), { root: g("dp"), rootMargin: "400px" });
      for (let i = 0; i < THEMES.count; i++) {
        const th = mk("div", "", "th"); th.dataset.i = i; const f = mk("iframe"); f.title = "تصميم " + (i + 1); f.setAttribute("scrolling", "no");
        const zb = mk("button", "🔍", "zm");
        zb.onclick = ev => { ev.stopPropagation(); ovf.srcdoc = pdoc(b, THEMES.css(i)); ov.style.display = "grid"; };
        th.onclick = () => { chosen = i; [...thWrap.children].forEach(x => x.classList.toggle("on", x === th)); say("اخترت تصميم " + (i + 1) + " ✅"); };
        th.append(f, mk("span", "تصميم " + (i + 1)), zb); thWrap.appendChild(th);
      }
      [...thWrap.children].forEach(th => { th.firstChild.style.transform = "scale(" + (th.clientWidth / 360) + ")"; io.observe(th); });
    };
    coBox.append(logo.el, hero.el, mk("b", "المشروعات"), list, addb, mk("b", "التصميم (اللي تختاره هو اللي يتنشر)"), prev, thWrap, pub, chk, res);

    const bad = m => { say(m, true); return null; };
    function collect(pv) {
      const slug = F.slug.value.trim().toLowerCase();
      if (!/^[a-z0-9][a-z0-9-]{1,29}$/.test(slug) || ["core", "img", "assets"].includes(slug)) return bad("الـ slug غلط: حروف إنجليزي صغيرة وأرقام وشرطة بس، من 2 لـ 30");
      const name = F.name.value.trim(), short = F.short.value.trim(), about = F.about.value.trim();
      if (!name) return bad("اكتب اسم الشركة"); if (!short) return bad("اكتب الاسم القصير");
      const phone = F.phone.value.replace(/\s/g, ""), phone2 = F.phone2.value.replace(/\s/g, ""), wa = F.wa.value.replace(/[\s+]/g, "");
      if (!/^\d{6,15}$/.test(phone)) return bad("التليفون لازم يبقى أرقام بس");
      if (phone2 && !/^\d{6,15}$/.test(phone2)) return bad("التليفون التاني لازم يبقى أرقام بس");
      if (!/^\d{8,15}$/.test(wa)) return bad("الواتساب لازم يبقى أرقام بالصيغة الدولية، زي 201xxxxxxxxx");
      const projects = [], images = [], seen = new Set();
      if (logo.get()) images.push({ key: "logo", id: "logo", ext: logo.get().ext, b64: logo.get().b64 });
      if (hero.get()) images.push({ key: "hero", id: "hero", ext: hero.get().ext, b64: hero.get().b64 });
      for (let i = 0; i < pjs.length; i++) {
        const P = pjs[i], pn = P.name.value.trim();
        if (!pn) return bad("مشروع رقم " + (i + 1) + " من غير اسم");
        if (seen.has(pn) || ["hero", "logo", "clip"].includes(pn)) return bad("اسم المشروع «" + pn + "» متكرر أو محجوز");
        seen.add(pn);
        const o = { name: pn };
        if (P.tag.value.trim()) o.tagline = P.tag.value.trim();
        const facts = P.facts.value.split("\n").map(s => s.trim()).filter(Boolean); o.facts = facts;
        if (P.pay.value.trim()) o.payment = P.pay.value.trim();
        if (P.del.value.trim()) o.delivery = P.del.value.trim();
        projects.push(o);
        const im = P.img.get(); if (im) images.push({ key: pn, id: "p" + (i + 1), ext: im.ext, b64: im.b64 });
      }
      if (!projects.length) return bad("ضيف مشروع واحد على الأقل");
      const SITE = { name, about, phone, whatsapp: wa, address: F.addr.value.trim(), preparedBy: null, projects };
      if (phone2) SITE.phone2 = phone2;
      const UI = { short, sub: F.sub.value.trim(), chips: F.chips.value.split(/[,،]/).map(s => s.trim()).filter(Boolean), calls: phone2 ? [{ label: "اتصل بالخط التاني", phone: "phone2" }] : [], badges: projects.some(p => p.payment || p.delivery), vars: deriveVars(C.n.value, C.n2.value, C.gd.value), sections: [] };
      if (F.sg.value !== "") UI.sg = +F.sg.value; if (F.sb.value !== "") UI.sb = +F.sb.value;
      if (!pv) { if (chosen < 0) return bad("اختار تصميم الأول: اضغط «عاين التصاميم»"); UI.css = window.THEMES.css(chosen); UI.theme = chosen + 1; }
      return { slug, SITE, UI, images };
    }

    async function exists(slug) {
      const h = async f => { try { return (await fetch("../" + slug + "/" + f, { method: "HEAD", cache: "no-store" })).ok; } catch (e) { return false; } };
      if (!(await h("index.html"))) return "none";
      return (await h("site.json")) ? "own" : "legacy";
    }
    const ERR = { bad_slug: "الـ slug مرفوض", bad_site: "بيانات الشركة ناقصة", img_unlinked: "صورة مش مربوطة بمشروع", bad_img: "صورة غلط", unauthorized: "كلمة السر غلط", too_many: "محاولات كتير، استنى شوية" };
    pub.onclick = async () => {
      res.textContent = ""; const body = collect(); if (!body) return;
      pub.disabled = true; say("بفحص الـ slug...");
      try {
        const ex = await exists(body.slug);
        if (ex === "legacy") return say("الشركة دي من الأربعة القديمة وتتعدل يدويًا. اختار slug تاني.", true);
        if (ex === "own" && overOk !== body.slug) { overOk = body.slug; return say("الشركة دي موجودة. اضغط انشر تاني لو عايز تستبدلها.", true); }
        say("بنشر ورفع الصور...");
        const j = await call("co_publish", body);
        if (j.ok) {
          overOk = ""; say("اتنشرت ✅ (commit " + j.commit + ")، الصفحة بتاخد دقيقة لحد ما تظهر");
          const a = mk("a", j.url); a.href = j.url; a.target = "_blank"; a.rel = "noopener"; res.appendChild(a);
        } else {
          say("فشل النشر: " + (ERR[j.error] || (j.detail ? j.detail : j.error === "net" ? "مفيش اتصال" : "غير معروف")) + (j.key ? " (" + j.key + ")" : ""), true);
          if (j.error === "server") { const k = await call("gh_check"); say(k.ok ? (k.push ? "التوكن شغال وفيه صلاحية push، المشكلة تانية: " + (j.detail || "؟") : "التوكن شغال بس من غير صلاحية push") : "التوكن مش شغال أو مش متحط", true); }
        }
      } finally { pub.disabled = false; }
    };
    chk.onclick = async () => { say("..."); const k = await call("gh_check"); say(k.ok ? (k.push ? "الربط بجيت هب شغال وفيه صلاحية push ✅" : "التوكن شغال بس من غير صلاحية push ❌") : "التوكن مش شغال أو مش متحط ❌", !(k.ok && k.push)); };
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
  if (/سعر|بكام|كام|تكلف|مقدم|قسط|تقسيط/.test(t)) k = "price";
  else if (new RegExp(UI.availRe || "متاح|وحد|احجز|حجز").test(t)) k = "avail";
  else if (/تسليم|استلام|ميعاد|موعد|امتى|إمتى/.test(t)) k = "date";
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
        const r = await fetch(SITE.workerUrl.replace(/\/chat$/, "/sales-chat"), { method: "POST", signal: c.signal, headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: hist.slice(-10), type: "realestate", site: SITE }) });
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
  const last = hist.slice(-5).map(h => (h.role === "user" ? "العميل: " : "المساعد: ") + h.text).join("\n");
  const want = hist.filter(h => h.role === "user").slice(-3).map(h => h.text).join(" | ");
  const txt = "السلام عليكم\nالاسم: " + ($("nm").value.trim() || "-") + "\nالتليفون: " + ($("tl").value.trim() || "-") +
    "\nعايز: " + (want || "-") + "\n\nملخص الكلام:\n" + last;
  window.open("https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(txt), "_blank");
}
(function () {
  const L = ["haraa","capital","infinity","abc","adam","captain","ebny","inscription","jmp","mtg","oneline","osool","teraz"];
  let n = L.indexOf(UI.slug);
  if (n < 0) { n = 0; for (const c of String(UI.slug || SITE.name)) n = (n * 31 + c.charCodeAt(0)) % 997; }
  const p = $("pk"); if (p) p.classList.add("pk" + (n % 7), "gm" + (n % 6), "bm" + ((n * 5 + 2) % 6));
  // قصص «جرّب الفرق»: 3 لمساعدنا و3 لبيخترع. الروبوت شمال والقصة يمين من غير تداخل. UI.sg / UI.sb بيختاروا القصة من لوحة الشركات
  const SG = ["بيدوّر في ملفات الشركة", "بيرد على 30 رسالة", "بيحجز ميعاد معاينة"], SB = ["بيرمي زهر يخترع سعر", "ميعاد مش موجود", "الملفات بتقع منه"];
  function scene(i, good) {
    const A = (nm, d) => 'class="sa" style="animation-name:' + nm + (d ? ";animation-delay:" + d + "s" : "") + '"';
    const W = (nm, d, inner) => "<g><g " + A(nm, d) + ">" + inner + "</g></g>";
    const say = (x, y, w, t, nm, f, c) => W(nm, 0, '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="22" rx="10" fill="' + (f || "var(--k)") + '"/><text x="' + (x + w / 2) + '" y="' + (y + 15) + '" font-size="11" font-weight="800" fill="' + (c || "#fff") + '" text-anchor="middle">' + t + "</text>");
    const ask = t => say(100, 2, 96, t, "sq", "#e8ecf3", "#14213d");
    const eyes = good ? '<g class="sbl"><rect x="30" y="50" width="8" height="15" rx="4" fill="var(--e)"/><rect x="54" y="50" width="8" height="15" rx="4" fill="var(--e)"/></g>'
      : '<circle cx="34" cy="58" r="6" fill="none" stroke="var(--e)" stroke-width="3" stroke-dasharray="20 6"/><circle cx="58" cy="58" r="6" fill="none" stroke="var(--e)" stroke-width="3" stroke-dasharray="20 6"/>';
    const bot = mv => W(mv, 0, '<path d="M46 32v-9" stroke="var(--d)" stroke-width="3"/><circle cx="46" cy="20" r="4.5" fill="var(--k)"/><path d="M20 34h52a12 12 0 0 1 12 12v24a12 12 0 0 1-12 12H40l-12 10V82h-8A12 12 0 0 1 8 70V46a12 12 0 0 1 12-12z" fill="var(--d)" stroke="#fff" stroke-width="3"/>' + eyes);
    const cal = (x, y, w, h) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#fff" stroke="var(--d)" stroke-width="2.5"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="14" rx="7" fill="var(--k)"/>';
    let s;
    if (good) s = [
      bot("stn") + ask("بكام شقة ١٢٠ م؟") + W("sdi", 0, '<rect x="134" y="34" width="40" height="52" rx="5" fill="#fff" stroke="var(--d)" stroke-width="2.5"/><path d="M141 46h26M141 56h26M141 66h26M141 76h16" stroke="#c9d1dc" stroke-width="3"/><rect ' + A("shl") + ' x="139" y="62" width="30" height="8" rx="2" fill="var(--k)"/>')
        + W("sle", 0, '<circle cx="142" cy="46" r="9" fill="#fff8" stroke="var(--k)" stroke-width="3.5"/><path d="M148 53l7 7" stroke="var(--k)" stroke-width="4.5" stroke-linecap="round"/>') + say(96, 98, 100, "من ملف المشروع ✓", "san"),
      bot("sbo") + [0, 1, 2].map(j => W("sms", j * .35, '<rect x="106" y="' + (6 + j * 28) + '" width="62" height="20" rx="9" fill="#e8ecf3"/><rect x="114" y="' + (13 + j * 28) + '" width="' + (30 + j * 6) + '" height="5" rx="2" fill="#b7c1cf"/>')
        + W("stk", 1.4 + j * .15, '<circle cx="182" cy="' + (16 + j * 28) + '" r="9" fill="var(--k)"/><path d="M177 ' + (16 + j * 28) + 'l4 4 7-7" fill="none" stroke="#fff" stroke-width="3"/>')).join("")
        + '<text class="scn" x="104" y="112" font-size="13" font-weight="900" fill="var(--k)">٣٠ رسالة اترد عليها</text>',
      bot("stn") + W("scl", 0, cal(112, 6, 76, 70) + [...Array(12)].map((_, j) => '<rect x="' + (120 + (j % 4) * 17) + '" y="' + (26 + Math.floor(j / 4) * 15) + '" width="12" height="10" rx="2" fill="#e8ecf3"/>').join("") + '<rect ' + A("sfi") + ' x="137" y="41" width="12" height="10" rx="2" fill="var(--k)"/>')
        + say(96, 96, 100, "المعاينة السبت ٥م ✓", "san")][i];
    else s = [
      bot("swo") + ask("بكام شقة ١٢٠ م؟") + W("sdc", 0, '<rect x="136" y="32" width="28" height="28" rx="6" fill="var(--k)"/><circle cx="143" cy="39" r="3" fill="#fff"/><circle cx="150" cy="46" r="3" fill="#fff"/><circle cx="157" cy="53" r="3" fill="#fff"/>')
        + W("sst", 0, '<rect x="122" y="66" width="56" height="20" rx="4" fill="#fff" stroke="var(--k)" stroke-width="3"/><text x="150" y="81" font-size="13" font-weight="900" fill="var(--k)" text-anchor="middle">وهمي</text>') + say(96, 98, 100, "٣٠٠ ألف بس! 🤑", "scr"),
      bot("swo") + ask("ممكن معاينة؟") + W("scl", 0, cal(114, 34, 64, 58) + '<g ' + A("sfl") + '><text x="146" y="80" font-size="17" font-weight="900" fill="var(--d)" text-anchor="middle">٣١ فبراير</text></g>')
        + W("sal", 0, '<circle cx="188" cy="44" r="9" fill="var(--k)"/><text x="188" y="49" font-size="13" font-weight="900" fill="#fff" text-anchor="middle">!</text>'),
      bot("swo") + [["sf1", 0], ["sf2", 14], ["sf3", 28]].map(([f, y]) => W("sca", 0, W(f, 0, '<rect x="' + (130 + y / 2) + '" y="' + (8 + y) + '" width="44" height="12" rx="3" fill="var(--k)" opacity="' + (1 - y / 70) + '"/>'))).join("")
        + say(96, 98, 100, "يمكن؟ 🤷", "san")][i];
    // ===== قصص إضافية: بعد القصص الـ3 الأصلية، 10 لمساعدنا و10 لبيخترع، فكل ديمو من الـ13 ياخد قصة مختلفة =====
    const R = (x, y, w, h, f, o) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o && o.r != null ? o.r : 4) + '" fill="' + (f || "#fff") + '"' + (o && o.s === 0 ? "" : ' stroke="var(--d)" stroke-width="2.5"') + "/>";
    const T = (x, y, t, sz, f) => '<text x="' + x + '" y="' + y + '" font-size="' + (sz || 12) + '" font-weight="900" fill="' + (f || "var(--k)") + '" text-anchor="middle">' + t + "</text>";
    const ln = (x, y, w) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="5" rx="2" fill="#c9d1dc"/>';
    const tk = (x, y, d) => W("stk", d, '<circle cx="' + x + '" cy="' + y + '" r="8" fill="var(--k)"/><path d="M' + (x - 4) + " " + y + 'l3 3.5 5.5-6.5" fill="none" stroke="#fff" stroke-width="2.5"/>');
    const al = (x, y) => W("sal", 0, '<circle cx="' + x + '" cy="' + y + '" r="8" fill="var(--k)"/>' + T(x, y + 5, "!", 13, "#fff"));
    const plot = (x, y) => R(x, y, 60, 54, "#fff") + '<path d="M' + x + " " + (y + 18) + "h60M" + x + " " + (y + 36) + "h60M" + (x + 20) + " " + y + "v54M" + (x + 40) + " " + y + 'v54" stroke="#c9d1dc" stroke-width="2"/>';
    const pin = '<path d="M150 40c-8 0-13 6-13 13 0 9 13 22 13 22s13-13 13-22c0-7-5-13-13-13z" fill="var(--k)"/><circle cx="150" cy="53" r="4.5" fill="#fff"/>';
    const map = R(112, 32, 76, 54, "#e8f0e6") + '<path d="M112 60h76M150 32v54" stroke="#c9d1dc" stroke-width="3"/>';
    const paper = R(116, 32, 68, 52, "#fff") + ln(124, 42, 52) + ln(124, 52, 40) + ln(124, 62, 46);
    const rows = (n, y0) => [...Array(n)].map((_, j) => W("sms", j * .35, R(110, y0 + j * 22, 70, 16, "#e8ecf3", { s: 0 }) + ln(116, y0 + 6 + j * 22, 28 + j * 9))).join("");
    const GX = [
      () => bot("stn") + ask("المساحة كام؟") + W("sdi", 0, plot(124, 32) + "<rect " + A("shl") + ' x="144" y="50" width="20" height="18" fill="var(--k)"/>') + say(96, 98, 100, "٤٥٠ م² من الملف ✓", "san"),
      () => bot("sbo") + ask("التقسيط كام سنة؟") + rows(3, 30) + tk(190, 78, 1.8) + say(96, 98, 100, "٧ سنين بالعقد ✓", "san"),
      () => bot("stn") + ask("فين المشروع؟") + W("sdi", 0, map) + W("sca", 1.1, pin) + W("sbo", 0, '<ellipse cx="150" cy="80" rx="10" ry="3" fill="var(--k)" opacity=".3"/>') + say(96, 98, 100, "سوهاج الجديدة ✓", "san"),
      () => bot("sbo") + ask("فيه عرض الشهر؟") + W("sdi", 0, '<circle cx="150" cy="46" r="9" fill="var(--k)"/><path d="M134 80a16 14 0 0 1 32 0z" fill="var(--k)"/>') + tk(178, 40, 1.6) + say(96, 98, 100, "هحوّلك للفريق ✓", "san"),
      () => bot("stn") + ask("كام دور؟") + [0, 1, 2, 3, 4, 5].map(j => W("scl", j * .25, R(126, 82 - j * 11, 48, 9, "#fff") + '<rect x="132" y="' + (84 - j * 11) + '" width="5" height="5" fill="var(--k)"/><rect x="144" y="' + (84 - j * 11) + '" width="5" height="5" fill="var(--k)"/><rect x="156" y="' + (84 - j * 11) + '" width="5" height="5" fill="var(--k)"/>')).join("") + tk(188, 54, 2) + say(96, 98, 100, "٦ أدوار من الملف ✓", "san"),
      () => bot("sbo") + ask("فيه جراج؟") + rows(3, 30) + tk(190, 38, 1.2) + W("stk", 1.8, '<circle cx="190" cy="82" r="8" fill="#b7c1cf"/><path d="M185 82h10" stroke="#fff" stroke-width="2.5"/>') + say(96, 98, 100, "الجراج ✓ بس", "san"),
      () => bot("stn") + ask("٢ ولا ٣ غرف؟") + W("sdi", 0, R(110, 32, 38, 52, "#fff") + T(129, 56, "٢", 18, "var(--d)") + ln(116, 66, 26)) + W("sdi", .4, R(154, 32, 38, 52, "#fff") + T(173, 56, "٣", 18, "var(--d)") + ln(160, 66, 26) + "<rect " + A("shl") + ' x="154" y="32" width="38" height="52" fill="var(--k)"/>') + say(96, 98, 100, "الفرق ٢٥ م² ✓", "san"),
      () => bot("sbo") + ask("الشركة مرخصة؟") + W("sdi", 0, paper) + W("sfi", 0, '<circle cx="168" cy="74" r="10" fill="var(--k)"/><path d="M163 74l3.5 3.5 6-7" fill="none" stroke="#fff" stroke-width="2.5"/>') + say(96, 98, 100, "الترخيص موجود ✓", "san"),
      () => bot("stn") + ask("أصغر وحدة كام؟") + [20, 32, 44, 56].map((h, j) => W("sdi", j * .25, R(118 + j * 18, 88 - h, 12, h, "var(--k)", { s: 0, r: 2 }))).join("") + tk(124, 62, 1.8) + say(96, 98, 100, "٨٠ م² من الملف ✓", "san"),
      () => bot("sbo") + ask("الساعة ٣ الفجر؟") + W("sbo", 0, '<circle cx="150" cy="58" r="26" fill="#fff" stroke="var(--d)" stroke-width="2.5"/><path d="M150 58v-16M150 58l11 6" stroke="var(--d)" stroke-width="3" stroke-linecap="round"/>') + say(96, 98, 100, "أنا صاحي ✓ اتفضل", "san")
    ];
    const BX = [
      () => bot("swo") + ask("فيه خصم؟") + W("sdc", 0, R(116, 34, 68, 40, "var(--k)", { r: 6, s: 0 }) + T(150, 60, "-٥٠٪", 20, "#fff")) + al(190, 34) + say(96, 98, 100, "خصم ٥٠٪ بكرة! 🎁", "scr"),
      () => bot("swo") + ask("التسليم إمتى؟") + W("sdi", 0, R(114, 50, 38, 24, "var(--k)", { s: 0 }) + R(152, 58, 18, 16, "#fff") + '<circle cx="126" cy="78" r="6" fill="var(--d)"/><circle cx="162" cy="78" r="6" fill="var(--d)"/>') + al(188, 44) + say(96, 98, 100, "بكرة الصبح! 🚚", "scr"),
      () => bot("swo") + ask("رقم المبيعات؟") + R(128, 30, 44, 60, "#fff") + "<g " + A("sfl") + ">" + T(150, 52, "٠١٢٣", 13, "var(--d)") + "</g><g " + A("sfl", .5) + ">" + T(150, 70, "٤٥٦٧", 13, "var(--d)") + "</g>" + al(186, 40) + say(96, 98, 100, "٠١٢٣-٤٥٦٧ 📞", "scr"),
      () => bot("swo") + ask("فيه ضمان؟") + W("swo", 0, '<path d="M150 32l26 8v20c0 16-11 26-26 32-15-6-26-16-26-32V40z" fill="var(--k)"/>' + T(150, 62, "١٠٠", 16, "#fff") + T(150, 76, "سنة", 10, "#fff")) + say(96, 98, 100, "ضمان ١٠٠ سنة 🛡", "scr"),
      () => bot("swo") + ask("فين المشروع؟") + W("sdi", 0, map) + W("sca", 0, W("sf1", 0, pin)) + W("sal", 0, '<path d="M186 34a9 9 0 1 0 6 14a7 7 0 1 1-6-14z" fill="var(--k)"/>') + say(96, 98, 100, "على القمر 🌙", "scr"),
      () => bot("swo") + ask("فيه حمام سباحة؟") + W("sca", 0, W("sf2", 0, R(112, 44, 76, 36, "#dff1fb", { r: 8 }) + '<path d="M118 60q6-6 12 0t12 0t12 0t12 0t12 0" fill="none" stroke="var(--k)" stroke-width="2.5"/>')) + say(96, 98, 100, "أكيد! وجاكوزي 😎", "scr"),
      () => bot("swo") + ask("السعر كام؟") + W("scl", 0, R(116, 32, 64, 20, "#fff") + T(148, 47, "٢٠٠ ألف", 12, "var(--d)")) + W("sca", 3, R(116, 58, 64, 20, "#fff") + T(148, 73, "٥٠٠ ألف", 12, "var(--k)")) + al(190, 54) + say(96, 98, 100, "٢٠٠… قصدي ٥٠٠", "scr"),
      () => bot("swo") + ask("رقم الترخيص؟") + W("sdi", 0, paper) + W("sst", 0, '<rect x="122" y="60" width="56" height="20" rx="4" fill="#fff" stroke="var(--k)" stroke-width="3"/>' + T(150, 75, "رقم ٧٧٧", 12)) + al(190, 36) + say(96, 98, 100, "الرقم ٧٧٧٧٧٧ 😎", "scr"),
      () => bot("swo") + ask("المساحة كام؟") + W("sdi", 0, plot(124, 32)) + W("sfi", 0, '<rect x="124" y="32" width="60" height="54" rx="4" fill="var(--k)" opacity=".35"/>') + say(96, 98, 100, "٣٠٠٠ م²! والله 😎", "scr"),
      () => bot("swo") + ask("ممكن معاينة؟") + W("scl", 0, R(114, 38, 56, 36, "#e8ecf3", { s: 0, r: 14 }) + [0, 1, 2].map(j => W("sbo", j * .5, '<circle cx="' + (130 + j * 14) + '" cy="56" r="5" fill="var(--k)"/>')).join("")) + say(96, 98, 100, "…مش عارف 🤷", "san")
    ];
    if (i >= 3) s = (good ? GX : BX)[i - 3]();
    return '<svg class="sc ' + (good ? "sg" : "sx") + '" viewBox="0 0 200 124" aria-hidden="true">' + s + "</svg>";
  }
  const sg = Number.isInteger(UI.sg) ? UI.sg % 13 : n % 13, sb = Number.isInteger(UI.sb) ? UI.sb % 13 : (n * 5 + 3) % 13;  // 13 قصة لكل جانب، والتبديل ده بيدّي كل ديمو من الـ13 قصة مختلفة
  const ig = document.querySelector("#og .ic"), ib = document.querySelector("#ob .ic");
  if (ig) ig.innerHTML = scene(sg, true);
  if (ib) ib.innerHTML = scene(sb, false);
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
