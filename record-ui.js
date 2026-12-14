// «سجّل من لينك»: بيشغّل تسجيل آلي على السيرفر (site-record). لو فشل بيظهر السبب وخطوات التسجيل اليدوي كبطاقات.
window.recordUI = (box, api, password, useFiles) => {
  const WHY = {
    captcha: ["🤖", "الموقع طالب تحقق «أنا مش روبوت»", "السيرفر مايقدرش يحلّه. سجّل أنت بتليفونك، إنسان عادي بيعدّي."],
    bot: ["🛡️", "الموقع حاجب السيرفرات", "فيه حماية (زي Cloudflare) بتمنع الأدوات الآلية. تليفونك بيعدّي عادي."],
    geo: ["🌍", "الموقع مش متاح خارج بلد معينة", "السيرفر برّه مصر. افتحه من تليفونك وسجّل."],
    login: ["🔐", "الصفحة محتاجة تسجيل دخول", "ادخل أنت بحسابك وسجّل الصفحة. إحنا مابناخدش بيانات دخول."],
    empty: ["👻", "الصفحة طلعت فاضية", "غالبًا الموقع بيمنع الأدوات الآلية. افتحه بنفسك وسجّل."],
    dns: ["❓", "اللينك مش شغال أو فيه غلطة", "راجع الكتابة وافتحه في متصفحك الأول."],
    ssl: ["🔓", "شهادة أمان الموقع فيها مشكلة", "الموقع نفسه مش آمن للفتح الآلي. سجّله يدويًا لو متأكد منه."],
    refused: ["🚪", "الموقع رفض الاتصال", "جرّب تاني بعد شوية، أو سجّل يدوي."],
    timeout: ["⏳", "الموقع اتأخر أوي", "ممكن بطيء أو واقع. سجّله يدوي لو بيفتح عندك."],
    dispatch: ["🔧", "مفتاح جيت هب مالوش صلاحية تشغيل التسجيل", "لازم المفتاح على Supabase يبقى فيه صلاحية Actions (workflow). لحد ما تتعدّل سجّل يدوي."],
    error: ["⚠️", "حصل خطأ مش متوقع", "جرّب مرة كمان، ولو اتكرر سجّل يدوي."],
  };
  // بطاقات اللعبة: كل بطاقة خطوة واحدة برسمة كبيرة
  const CARDS = [
    ["📱", "اقفل الإزعاج", "فعّل «عدم الإزعاج» وخلّي التليفون بالطول. من غير تكبير."],
    ["🌐", "افتح الموقع", "افتح اللينك في المتصفح واستنى لحد ما يحمّل كله."],
    ["🔴", "ابدأ التسجيل", "نزّل شريط الإشعارات واضغط «تسجيل الشاشة»، أو من الإعدادات السريعة."],
    ["👇", "انزل بالراحة", "اسحب لتحت ببطء، وقف ثانية عند الغلاف والأصناف والأزرار."],
    ["⏱️", "١٠–٢٠ ثانية بس", "موقع واحد، وسيبه ينزل لآخر الصفحة، وبعدين وقّف التسجيل."],
    ["✅", "افحصه وارفعه", "افتح «قواعد التسجيل وفحص الفيديو» وبعدين ارفعه هنا."],
  ];
  const wrap = document.createElement("div");
  wrap.innerHTML = `<label>سجّل من لينك موقع (آلي)<input id="ru" type="url" inputmode="url" dir="ltr" placeholder="https://..."></label>
<button type="button" id="rg">سجّل الموقع تلقائي</button><p id="rm"></p><div id="rr"></div>`;
  box.querySelector("b").after(wrap);
  const q = s => wrap.querySelector(s), say = t => { q("#rm").textContent = t; };
  const call = b => fetch(api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password, ...b }) }).then(r => r.json()).catch(() => ({ error: "مفيش اتصال" }));
  const manual = job => {
    const [ic, title, tip] = WHY[job.reason] || WHY.error, r = q("#rr"); r.textContent = "";
    const reason = document.createElement("div");
    reason.style.cssText = "border:1px solid #8886;border-radius:14px;padding:12px;margin:8px 0;text-align:center";
    const h = document.createElement("div"); h.style.fontSize = "40px"; h.textContent = ic;
    const t = document.createElement("b"); t.textContent = title;
    const p = document.createElement("p"); p.textContent = tip;
    reason.append(h, t, p);
    if (job.shots?.[0]) { const i = new Image; i.src = job.shots[0]; i.alt = "اللي السيرفر شافه"; i.style.cssText = "width:120px;border-radius:8px;border:1px solid #8886"; const c = document.createElement("small"); c.textContent = "ده اللي السيرفر شافه"; reason.append(i, document.createElement("br"), c); }
    r.append(reason);
    let n = 0;
    const card = document.createElement("div"), bar = document.createElement("div"), nav = document.createElement("div");
    card.style.cssText = "border:2px solid #1d6b47;border-radius:18px;padding:16px;text-align:center;min-height:170px";
    bar.style.cssText = "height:8px;border-radius:8px;background:#8883;margin:8px 0;overflow:hidden";
    nav.style.cssText = "display:flex;gap:8px";
    const btn = (txt, fn) => { const b = document.createElement("button"); b.type = "button"; b.textContent = txt; b.style.cssText = "flex:1;padding:10px"; b.onclick = fn; return b; };
    const draw = () => {
      const [e, a, d] = CARDS[n];
      card.textContent = "";
      const big = document.createElement("div"); big.style.fontSize = "56px"; big.textContent = e;
      const st = document.createElement("small"); st.textContent = `الخطوة ${n + 1} من ${CARDS.length}`;
      const hh = document.createElement("h3"); hh.textContent = a;
      const pp = document.createElement("p"); pp.textContent = d;
      card.append(big, st, hh, pp);
      bar.innerHTML = `<div style="height:100%;width:${(n + 1) / CARDS.length * 100}%;background:#1d6b47"></div>`;
      nav.textContent = "";
      if (n) nav.append(btn("السابق", () => { n--; draw(); }));
      if (n < CARDS.length - 1) nav.append(btn("التالي ◀", () => { n++; draw(); }));
      else {
        const rec = document.createElement("a"); rec.href = "record.html"; rec.target = "_blank"; rec.textContent = "قواعد التسجيل وفحص الفيديو";
        rec.style.cssText = "flex:1;padding:10px;text-align:center;border:1px solid #8886;border-radius:8px";
        const up = btn("ارفع التسجيل", () => box.querySelector("#gs").click());
        nav.append(rec, up);
      }
    };
    draw(); r.append(card, bar, nav);
  };
  const done = async job => {
    say("خلص التسجيل. بقرا الشكل…");
    q("#rr").textContent = "";
    const row = document.createElement("div"); row.style.cssText = "display:flex;gap:6px;overflow-x:auto;padding:4px 0";
    job.shots.forEach(s => { const i = new Image; i.src = s; i.style.cssText = "height:150px;border-radius:8px;border:1px solid #8886"; row.append(i); });
    if (job.video) { const a = document.createElement("a"); a.href = job.video; a.target = "_blank"; a.textContent = "فتح فيديو التسجيل"; q("#rr").append(a); }
    q("#rr").append(row);
    const files = await Promise.all(job.shots.map(async (s, i) => new File([await fetch(s).then(r => r.blob())], `s${i + 1}.jpg`, { type: "image/jpeg" })));
    await useFiles(files);
  };
  q("#rg").onclick = async () => {
    const url = q("#ru").value.trim(), btn = q("#rg");
    if (!/^https?:\/\//i.test(url)) return say("اكتب اللينك كامل وبيبدأ بـ https://");
    btn.disabled = true; q("#rr").textContent = ""; say("بجهّز التسجيل… ممكن ياخد من دقيقة لدقيقتين");
    try {
      const s = await call({ action: "start", url });
      if (s.error) throw Error(s.error);
      let job = s.job;
      for (let i = 0; i < 80 && ["queued", "running"].includes(job.status); i++) {
        await new Promise(r => setTimeout(r, 4000));
        const j = await call({ action: "status", id: job.id });
        if (j.error) throw Error(j.error);
        job = j.job; say(job.status === "queued" ? "في الطابور…" : "بيسجّل الموقع دلوقتي…");
      }
      if (job.status === "done") await done(job);
      else { say("التسجيل الآلي ما نفعش. اتبع الخطوات تحت وسجّل بتليفونك."); manual(job.status === "queued" || job.status === "running" ? { ...job, reason: "timeout" } : job); }
    } catch (e) { say(e.message || "حصل خطأ، جرّب تاني"); manual({ reason: "error" }); }
    btn.disabled = false;
  };
};
