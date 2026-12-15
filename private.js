// قسم «ديموهات خاصة» في الترس: توليد، إعدادات، تصنيف، أرشفة.
window.privateUI = ({ view, say, call, API, pw, json, esc, home }) => {
  const $ = s => document.querySelector(s);
  const ST = [["new", "جديد"], ["ok", "معتمد"], ["no", "مرفوض"]];
  const FIX = [["name", "الاسم"], ["about", "نبذة"], ["phone", "التليفون"], ["whatsapp", "الواتساب"], ["address", "العنوان"], ["hours", "المواعيد"], ["delivery", "التوصيل"]];
  const list = async () => await json("private/list.json").catch(() => []) || [];
  const shrink = async (f, max) => { const b = await createImageBitmap(f), k = Math.min(1, max / Math.max(b.width, b.height)), c = document.createElement("canvas"); c.width = b.width * k; c.height = b.height * k; c.getContext("2d").drawImage(b, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", .82); };
  const frames = async file => {
    const v = document.createElement("video"), url = URL.createObjectURL(file), wait = ev => new Promise((ok, no) => { setTimeout(() => no(Error("مقدرتش أقرا الفيديو")), 15000); v.addEventListener(ev, ok, { once: true }); });
    v.muted = v.playsInline = true; v.preload = "auto"; let p = wait("loadeddata"); v.src = url; await p;
    const c = document.createElement("canvas"), k = Math.min(1, 1200 / Math.max(v.videoWidth, v.videoHeight)), out = []; c.width = v.videoWidth * k; c.height = v.videoHeight * k;
    for (const at of [.08, .36, .64, .92]) { p = wait("seeked"); v.currentTime = v.duration * at; await p; c.getContext("2d").drawImage(v, 0, 0, c.width, c.height); out.push(c.toDataURL("image/jpeg", .8)); }
    URL.revokeObjectURL(url); return out;
  };
  async function main(msg) {
    view("<p>بحمّل...</p>"); const L = await list(), R = await json("restaurants/list.json").catch(() => []);
    view(`<button id="back">رجوع</button><h3>ديموهات خاصة</h3>
<label>البيانات من مطعم<select id="src">${R.map(r => `<option value="${esc(r.slug)}">${esc(r.name)}</option>`).join("")}</select></label>
<label>لينك الموقع (للتوثيق)<input id="url" dir="ltr"></label><label>تسجيل الشاشة أو لحد ٤ صور<input type="file" id="f" accept="image/*,video/*" multiple></label><button id="gen">ولّد التصميم</button><hr><h4>نسخة طبق الأصل من موقع</h4><input id="cu" dir="ltr" placeholder="https://..."><button id="cp">انسخ وضيف المساعد</button><hr>
<select id="flt"><option value="">كل التصنيفات</option>${ST.map(([v, n]) => `<option value="${v}">${n}</option>`).join("")}</select><div id="ls"></div>`);
    $("#back").onclick = home; if (msg) say(msg);
    const show = () => {
      const f = $("#flt").value; $("#ls").textContent = "";
      L.filter(x => !f || x.status === f).forEach(x => {
        const d = document.createElement("fieldset");
        d.innerHTML = `<b>${esc(x.name)}</b> <small>${esc(x.date)}</small><br><a href="private/${esc(x.slug)}/" target="_blank">افتح</a><select>${ST.map(([v, n]) => `<option value="${v}">${n}</option>`).join("")}</select><button type="button">عدّل</button><button type="button">🗑 أرشيف</button>`;
        const s = d.querySelector("select"), [ed, del] = d.querySelectorAll("button"); s.value = x.status;
        s.onchange = async () => { x.status = s.value; const j = await call({ action: "publish", files: [{ path: "private/list.json", content: JSON.stringify(L) }] }); say(j.ok ? "اتصنف ✅" : j.error); };
        if (x.kind === "clone") ed.hidden = true;
        ed.onclick = async () => { const D = await json(`private/${x.slug}/data.json`).catch(() => null); D ? edit(D, x, true) : say("لسه بيتنشر، استنى دقيقتين"); };
        del.onclick = async () => { if (!del.dataset.s) { del.dataset.s = 1; del.textContent = "تأكيد؟"; return; } const j = await call({ action: "archive", dir: "private", slug: x.slug, name: x.name }); j.ok ? main("اتنقل للأرشيف ✅") : say(j.error); };
        $("#ls").append(d);
      });
    };
    $("#flt").onchange = show; show();
    $("#cp").onclick = async () => {
      const u = $("#cu").value.trim(), btn = $("#cp"), rec = b => fetch(API + "site-record", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw, ...b }) }).then(r => r.json());
      if (!/^https?:\/\//.test(u)) return say("اكتب اللينك كامل");
      btn.disabled = true;
      try {
        say("بسجّل الموقع وبنسخ الصفحة… دقيقة أو اتنين");
        let j = await rec({ action: "start", url: u }); if (!j.ok) throw Error(j.error);
        let job = j.job;
        for (let i = 0; i < 70 && ["queued", "running"].includes(job.status); i++) { await new Promise(r => setTimeout(r, 5000)); job = (await rec({ action: "status", id: job.id })).job || job; }
        if (job.status !== "done") throw Error("التسجيل فشل: " + (job.detail || job.reason || job.status));
        if (!job.page) throw Error("الصفحة ما اتنسختش");
        say("الذكاء بيختار مكان الزرار…");
        const imgs = await Promise.all(job.shots.slice(0, 3).map(async x => { const b = await (await fetch(x)).blob(); return (await shrink(b, 900)).split(",")[1]; }));
        const g = await fetch(API + "design-gen", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw, images: imgs, mode: "place" }) }).then(r => r.json());
        if (!g.ok) throw Error(g.error);
        let html = await (await fetch(job.page)).text();
        const mt = html.match(/name="x-clone" content="(\w):([\d.]+)"/); say("اتنسخ بطريقة " + (mt ? ({ A: "الصفحة الأصلية بسكربتاتها", B: "اللقطة المرسومة", C: "اللقطة مع إظهار الأنيميشن", D: "اللقطة بخطوطها وصورها جواها", G: "اللقطة الكاملة بـCSS موحّد", E: "اللقطة الكاملة (خطوط وصور + أنيميشن)" }[mt[1]] + " (فرق عن الأصل " + mt[2] + ")") : "") + (html.match(/x-interact" content="(\d+):(\d+)/) ? ". اتسجّل تفاعل " + RegExp.$1 + " من " + RegExp.$2 + " زرار" : "") + ". بنشر…");
        const tag = `<script src="../assist.js" data-pos="${g.look.pos}"></scr` + "ipt>";
        html = /<\/body>/i.test(html) ? html.replace(/<\/body>/i, () => tag + "</body>") : html + tag;
        const slug = "c-" + Date.now().toString(36), L = await list(), host = new URL(u).hostname.replace(/^www\./, "");
        L.push({ slug, name: host, date: new Date().toISOString().slice(0, 10), url: u, status: "new", kind: "clone", pos: g.look.pos });
        const r = await call({ action: "publish", files: [{ path: `private/${slug}/index.html`, content: html }, { path: "private/list.json", content: JSON.stringify(L) }] });
        if (!r.ok) throw Error(r.error);
        main("اتنشر ✅ مكان الزرار: " + g.look.pos + ". اللينك هيشتغل خلال دقيقتين");
      } catch (e) { say(e.message); btn.disabled = false; }
    };
    $("#gen").onclick = async () => {
      const files = [...$("#f").files].slice(0, 4); if (!files.length) return say("ارفع التسجيل الأول");
      const b = $("#gen"); b.disabled = true; say("بيولّد التصميم… ممكن ياخد دقيقتين");
      try {
        const vid = files.find(f => f.type.startsWith("video/"));
        const images = (vid ? await frames(vid) : await Promise.all(files.map(f => shrink(f, 1200)))).map(x => x.split(",")[1]);
        const j = await fetch(API + "design-gen", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw, images }) }).then(r => r.json());
        if (!j.ok) throw Error(j.error);
        const base = `restaurants/${$("#src").value}/`, S = await json(base + "data.json"), M = await json(base + "media.json").catch(() => null) || {};
        const abs = v => v && !/^(data:|https?:)/.test(v) ? "../../" + base + v : v;
        const D = { ...Object.fromEntries(FIX.map(([k]) => [k, S[k] || ""])), sections: S.sections, look: j.look, source: $("#url").value.trim(),
          values: Object.fromEntries(j.look.fields.filter(f => f.type !== "image").map(f => [f.id, f.default || ""])), images: { logo: abs(M.logo), hero: abs(M.hero) } };
        const slug = "p-" + Date.now().toString(36);
        edit(D, { slug, name: D.name, date: new Date().toISOString().slice(0, 10), url: D.source, status: "new" }, false);
      } catch (e) { say("ما اتولدش: " + e.message); b.disabled = false; }
    };
  }
  function edit(D, x, saved) {
    const lines = s => s.items.map(i => [`${i.name} - ${i.price}`, i.desc || "", i.serves || ""].join(" | ").replace(/( \| )+$/, "")).join("\n");
    const imgs = [["logo", "اللوجو"], ["hero", "الصورة الرئيسية"], ...D.look.fields.filter(f => f.type === "image").map(f => [f.id, f.label])];
    view(`<button id="back">رجوع</button><h3>إعدادات ${esc(x.name)}</h3>
${FIX.map(([k, n]) => `<label>${n}<input id="f_${k}" value="${esc(D[k])}"></label>`).join("")}
${D.look.fields.filter(f => f.type !== "image").map(f => `<label>${esc(f.label)}<input id="v_${f.id}" type="${f.type === "color" ? "color" : "text"}" value="${esc(D.values[f.id])}"></label>`).join("")}
${imgs.map(([k, n]) => `<label>${esc(n)}<input type="file" accept="image/*" data-k="${k}"></label>`).join("")}
<h4>المنيو</h4>${D.sections.map((s, i) => `<fieldset><input id="sn${i}" value="${esc(s.name)}"><textarea id="si${i}" rows="6">${esc(lines(s))}</textarea></fieldset>`).join("")}
<button id="pv">معاينة</button><div id="pvb"></div><button id="go">احفظ وانشر</button>`);
    $("#back").onclick = () => main();
    document.querySelectorAll("[data-k]").forEach(i => i.onchange = async () => { D.images[i.dataset.k] = await shrink(i.files[0], 1200); });
    const collect = () => {
      FIX.forEach(([k]) => D[k] = $("#f_" + k).value.trim());
      D.look.fields.filter(f => f.type !== "image").forEach(f => D.values[f.id] = $("#v_" + f.id).value);
      D.sections = D.sections.map((s, i) => ({ name: $("#sn" + i).value, items: $("#si" + i).value.split("\n").filter(l => l.trim()).map(l => { const [main, desc, serves] = l.split("|").map(v => v.trim()), m = main.match(/^(.+)\s*-\s*([\d.]+)/); if (!m) throw Error("السطر ده محتاج سعر: " + l); return { name: m[1].trim(), price: +m[2], desc, serves }; }) }));
    };
    $("#pv").onclick = () => { try { collect(); const f = document.createElement("iframe"); f.style.cssText = "width:100%;height:70vh;border:1px solid #8886";
      f.srcdoc = `<!doctype html><html dir="rtl"><head><base href="${new URL(`private/${x.slug}/`, location.href)}"><meta name="viewport" content="width=device-width"></head><body><script>window.PREVIEW=${JSON.stringify(D).replace(/</g, "\\u003c")}</scr` + `ipt><script src="../render.js"></scr` + `ipt></body></html>`;
      $("#pvb").replaceChildren(f); } catch (e) { say(e.message); } };
    $("#go").onclick = async () => {
      try {
        collect(); const dir = `private/${x.slug}/`, files = [], d = JSON.parse(JSON.stringify(D));
        for (const [k, v] of Object.entries(d.images)) if (v?.startsWith("data:")) {
          const name = `img-${k.replace(/_/g, "-")}-${Date.now().toString(36)}.webp`; files.push({ path: dir + name, content: v.split(",")[1], encoding: "base64" }); d.images[k] = name; }
        files.push({ path: dir + "data.json", content: JSON.stringify(d) });
        if (!saved) files.push({ path: dir + "index.html", content: `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"></head><body><script src="../render.js"></script></body></html>\n` });
        const L = await list(), i = L.findIndex(y => y.slug === x.slug); x.name = d.name; i < 0 ? L.push(x) : L[i] = x;
        files.push({ path: "private/list.json", content: JSON.stringify(L) });
        $("#go").disabled = true; say("بنشر..."); const j = await call({ action: "publish", files }); $("#go").disabled = false;
        if (j.ok) { saved = true; D.images = d.images; } say(j.ok ? "اتنشر ✅ اللينك هيشتغل خلال دقيقتين" : j.error);
      } catch (e) { say(e.message); $("#go").disabled = false; }
    };
  }
  main();
};
