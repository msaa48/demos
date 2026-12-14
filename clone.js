// «اقتبس من موقع»: الذكاء (بمفاتيح الإعدادات) بيقرا ترتيب السكرين شوت ويرجّع اختيارات شكل بس (مفيش نص ولا صور بتتنقل).
// المفاتيح على السيرفر (دالة clone-look).
window.cloneUI = (S, anchor, url, password, preview) => {
  const O = { homeShape: ["full", "card", "circle", "glass"], askShape: ["classic", "center", "simple"], btnShape: ["round", "soft", "square"],
    cols: [1, 2], card: ["flat", "shadow", "outline", "line"], head: ["band", "center", "underline", "side"], space: ["tight", "wide"], align: ["start", "center"], askPlace: ["float", "banner", "button"] };
  const box = document.createElement("fieldset");
  box.innerHTML = `<b>اقتبس من موقع</b>
<a href="record.html" target="_blank">قواعد التسجيل وفحص الفيديو</a>
<label>سكرين شوت (لحد ٤ صور) أو تسجيل شاشة<input type="file" id="gs" accept="image/*,video/*" multiple></label>
<p id="gm"></p><div id="gr" style="display:flex;gap:10px;overflow-x:auto;padding:4px 0"></div>
<button type="button" id="gx">إلغاء الاقتباس</button>`;
  anchor.before(box);
  const q = s => box.querySelector(s), say = t => { q("#gm").textContent = t; };
  const b64 = async f => { const b = await createImageBitmap(f), k = Math.min(1, 1400 / Math.max(b.width, b.height)), c = document.createElement("canvas"); c.width = b.width * k; c.height = b.height * k; c.getContext("2d").drawImage(b, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", .8).split(",")[1]; };
  // تسجيل الشاشة: بناخد منه ٤ لقطات متوزعة على طوله (الفيديو نفسه مابيترفعش)
  const frames = async file => {
    const v = document.createElement("video"), url = URL.createObjectURL(file);
    const wait = ev => new Promise((ok, no) => { const t = setTimeout(() => no(Error("مقدرتش أقرا الفيديو")), 15000); v.addEventListener(ev, () => { clearTimeout(t); ok(); }, { once: true }); v.onerror = () => { clearTimeout(t); no(Error("صيغة الفيديو مش مدعومة، جرّب تسجيل تاني")); }; });
    try {
      v.muted = true; v.playsInline = true; v.preload = "auto";
      let p = wait("loadeddata"); v.src = url; await p;
      if (!isFinite(v.duration)) { p = wait("seeked"); v.currentTime = 1e7; await p; }
      const out = [], k = Math.min(1, 1400 / Math.max(v.videoWidth, v.videoHeight)), cv = document.createElement("canvas");
      cv.width = v.videoWidth * k; cv.height = v.videoHeight * k;
      for (const at of [.08, .36, .64, .92]) {
        p = wait("seeked"); v.currentTime = v.duration * at; await p;
        cv.getContext("2d").drawImage(v, 0, 0, cv.width, cv.height); out.push(cv.toDataURL("image/jpeg", .8).split(",")[1]);
      }
      return out;
    } finally { URL.revokeObjectURL(url); }
  };
  const shots = async files => { const vid = files.find(f => f.type.startsWith("video/")); return vid ? frames(vid) : Promise.all(files.map(b64)); };
  const set = (id, v) => { const e = document.querySelector("#" + id); if (e) e.value = v; };
  // اختيارات شكل بس من القيم المعروفة
  const pick = a => { const v = k => O[k].includes(a[k]) ? a[k] : O[k][0];
    return { homeShape: v("homeShape") === "full" ? undefined : v("homeShape"), askShape: v("askShape") === "classic" ? undefined : v("askShape"), btnShape: v("btnShape"), design: undefined,
      clone: { cols: v("cols"), card: v("card"), head: v("head"), space: v("space"), align: v("align"), ask: v("askPlace") } }; };
  const card = r => {
    const c = document.createElement("div"); c.style.cssText = "flex:0 0 195px;text-align:center";
    const t = document.createElement("b"); t.textContent = r.via; c.append(t);
    if (!r.look) { const p = document.createElement("p"); p.textContent = "ما نفعش: " + r.error; c.append(p); return c; }
    const look = pick(r.look), win = document.createElement("div"), f = document.createElement("iframe"), bar = document.createElement("div");
    win.style.cssText = "width:195px;height:380px;overflow:hidden;border:1px solid #8886;border-radius:12px;direction:ltr";
    f.style.cssText = "width:390px;height:760px;border:0;transform:scale(.5);transform-origin:0 0";
    const show = hash => { f.srcdoc = preview(look, hash); };
    bar.style.cssText = "display:flex;gap:4px";
    const btn = (text, fn) => { const b = document.createElement("button"); b.type = "button"; b.textContent = text; b.style.cssText = "flex:1;padding:6px;margin:4px 0"; b.onclick = fn; return b; };
    bar.append(btn("الرئيسية", () => show("")), btn("المنيو", () => show("menu")), btn("المساعد", () => show("ask")));
    const use = btn("اعتمد ده", () => {
      set("s_homeShape", look.homeShape || ""); set("s_askShape", look.askShape || ""); set("s_btnShape", look.btnShape); set("lib", "");
      S.clone = look.clone; say("اتعمد تصميم " + r.via + ". دوس احفظ وانشر لو عايز تنشره.");
      box.dispatchEvent(new Event("input", { bubbles: true }));
    });
    use.style.width = "100%"; win.append(f); c.append(win, bar, use); show("");
    return c;
  };
  q("#gx").onclick = () => { delete S.clone; say("اتلغى الاقتباس"); };
  const run = async files => {
    if (!files.length) return;
    try {
      say("بقرا الشكل… ممكن ياخد دقيقة");
      const j = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password, images: await shots(files) }) }).then(r => r.json());
      if (!j.ok) throw Error("الخدمة رفضت الطلب: " + (j.error || ""));
      if (!j.results.length) throw Error("مفيش مفاتيح شغالة في الإعدادات");
      const list = q("#gr"); list.textContent = "";
      j.results.forEach(r => list.append(card(r)));
      say(j.results.some(r => r.look) ? "اسحب بالعرض وقارن، ودوس «اعتمد ده» على اللي يعجبك." : "ولا مفتاح نفع، السبب تحت كل واحد.");
    } catch (err) { say(err.message || "حصل خطأ، جرّب تاني"); }
  };
  q("#gs").onchange = async e => { await run([...e.target.files].slice(0, 4)); e.target.value = ""; };
  // التسجيل الآلي من لينك + بطاقات التسجيل اليدوي لو فشل
  const rs = document.createElement("script");
  rs.src = new URL("record-ui.js", location.href).href + "?v=1";
  rs.onload = () => window.recordUI(box, url.replace("clone-look", "site-record"), password, run);
  document.head.append(rs);
};
