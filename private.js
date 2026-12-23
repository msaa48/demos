// قسم «نسخ المواقع» في الترس: نسخة طبق الأصل من لينك، وأرشفة.
window.privateUI = ({ view, say, call, API, pw, json, esc, home }) => {
  const $ = s => document.querySelector(s);
  const list = async () => await json("private/list.json").catch(() => []) || [];
  const shrink = async (f, max) => { const b = await createImageBitmap(f), k = Math.min(1, max / Math.max(b.width, b.height)), c = document.createElement("canvas"); c.width = b.width * k; c.height = b.height * k; c.getContext("2d").drawImage(b, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", .82); };
  async function main(msg) {
    view("<p>بحمّل...</p>"); const L = await list();
    view(`<button id="back">رجوع</button><h3>نسخ المواقع</h3>
<p>نسخة طبق الأصل من موقع، وعليها المساعد.</p><input id="cu" dir="ltr" placeholder="https://..."><button id="cp">انسخ وضيف المساعد</button><hr><div id="ls"></div>`);
    $("#back").onclick = home; if (msg) say(msg);
    L.forEach(x => {
      const d = document.createElement("fieldset");
      d.innerHTML = `<b>${esc(x.name)}</b> <small>${esc(x.date)}</small><br><a href="private/${esc(x.slug)}/" target="_blank" style="color:#fff;background:#1d3a6e;text-align:center">افتح</a><button type="button">🗑 أرشيف</button>`;
      const del = d.querySelector("button");
      del.onclick = async () => { if (!del.dataset.s) { del.dataset.s = 1; del.textContent = "تأكيد؟"; return; } const j = await call({ action: "archive", dir: "private", slug: x.slug, name: x.name }); j.ok ? main("اتنقل للأرشيف ✅") : say(j.error); };
      $("#ls").append(d);
    });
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
  }
  main();
};
