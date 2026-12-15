// بيفتح الموقع بحجم موبايل، بيسجّل فيديو وهو بينزل بالراحة، ويطلّع ٤ لقطات.
// لو الموقع حاجبنا أو محتاج تسجيل دخول بيبلّغ بالسبب بدل ما يطلّع فيديو فاضي.
import { chromium } from "playwright";
import { readFile, stat, mkdir, copyFile, writeFile } from "node:fs/promises";

const { JOB_ID, JOB_TOKEN, SITE_URL, API } = process.env;
const DIR = "out", W = 390, H = 844;

// كود بيشتغل جوه الصفحة: ترقيم كل العناصر (data-mid) وتحديد كل اللي بيتداس عليه (data-cid)
const STAMP = () => {
  let k = 0; for (const e of document.querySelectorAll("*")) e.setAttribute("data-mid", String(k++));
  const sel = 'button,[role=button],[role=tab],[role=menuitem],summary,[aria-expanded],[aria-controls],[data-toggle],[data-bs-toggle],[data-target],.swiper-button-next,.swiper-button-prev,.slick-arrow,.owl-next,.owl-prev,[class*=toggle],[class*=hamburger],[class*=burger],[class*=menu-btn],[class*=close],a[href="#"],a[href^="javascript"],[onclick],input[type=checkbox],input[type=radio],label[for]';
  const list = []; for (const e of document.querySelectorAll(sel)) {
    if (e.type === "submit" || e.closest("[data-cid]") || getComputedStyle(e).pointerEvents === "none") continue;
    e.setAttribute("data-cid", String(list.length)); list.push(e); if (list.length >= 40) break;
  }
  return list.length;
};
const LIB = `(() => {
  const q = id => document.querySelector('[data-mid="' + id + '"]');
  const ins = (p, h, b) => { const P = q(p); if (!P) return; const t = document.createElement("template"); t.innerHTML = h; const n = t.content.firstElementChild; if (n) P.insertBefore(n, b && q(b) || null); };
  const del = id => { const e = q(id); if (e) e.remove(); };
  window.__apply = (muts, fwd) => { for (const m of fwd ? muts : [...muts].reverse()) {
    if (m.t === "a") { const e = q(m.id); if (!e) continue; const v = fwd ? m.v : m.o; v === null ? e.removeAttribute(m.n) : e.setAttribute(m.n, v); }
    else if (m.t === "add") fwd ? ins(m.p, m.h, m.b) : del(m.i);
    else if (m.t === "rm") fwd ? del(m.id) : ins(m.p, m.h, m.b);
  } };
  window.__idle = async () => { const s = new Set(); const o = new MutationObserver(l => l.forEach(m => { if (m.type === "attributes" && m.target.dataset) s.add(m.target.dataset.mid + "|" + m.attributeName); })); o.observe(document.documentElement, { attributes: true, subtree: true }); await new Promise(r => setTimeout(r, 1100)); o.disconnect(); return [...s]; };
  window.__probe = async (cid, ign, manual) => {
    const ig = new Set(ign), muts = [], stamp = e => [e, ...e.querySelectorAll("*")].forEach(x => { if (!x.dataset.mid) x.dataset.mid = "x" + (window.__n = (window.__n || 0) + 1); });
    const o = new MutationObserver(list => { for (const m of list) {
      const pid = m.target.dataset && m.target.dataset.mid;
      if (m.type === "attributes") { const id = pid; if (!id || /^data-(mid|cid)$/.test(m.attributeName) || ig.has(id + "|" + m.attributeName)) continue; muts.push({ t: "a", id, n: m.attributeName, o: m.oldValue, v: m.target.getAttribute(m.attributeName) }); continue; }
      if (!pid) continue;
      for (const a of m.addedNodes) if (a.nodeType === 1) { stamp(a); muts.push({ t: "add", p: pid, i: a.dataset.mid, h: a.outerHTML, b: a.nextElementSibling && a.nextElementSibling.dataset.mid || null }); }
      for (const r of m.removedNodes) if (r.nodeType === 1 && r.dataset && r.dataset.mid) muts.push({ t: "rm", id: r.dataset.mid, p: pid, h: r.outerHTML, b: m.nextSibling && m.nextSibling.dataset && m.nextSibling.dataset.mid || null });
    } });
    o.observe(document.documentElement, { attributes: true, attributeOldValue: true, childList: true, subtree: true });
    const el = document.querySelector('[data-cid="' + cid + '"]'); if (!el) return null;
    if (!manual) el.click(); await new Promise(r => setTimeout(r, manual ? 1500 : 900)); o.disconnect();
    return muts;
  };
})()`;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const post = async body => { const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: JOB_ID, token: JOB_TOKEN, ...body }) }); return r.json().catch(() => ({})); };

// أسباب الفشل: السبب بيتحوّل لرسالة عربي في الترس
const RE = {
  captcha: /captcha|recaptcha|hcaptcha|verify you are human|are you a robot|i'm not a robot|أثبت أنك/i,
  bot: /just a moment|checking your browser|attention required|access denied|unusual traffic|request blocked|cf-chl|ddos protection|pardon our interruption/i,
  geo: /not available in your (country|region)|unavailable in your (country|region)|غير متاح في (بلدك|منطقتك)/i,
};

async function upload(urls, name, mime) {
  const body = await readFile(`${DIR}/${name}`);
  const r = await fetch(urls[name], { method: "PUT", headers: { "Content-Type": mime, "x-upsert": "true" }, body });
  if (!r.ok) throw Error(`upload ${name} ${r.status}`);
}

async function finish(res, files = []) {
  let shots = [], video = null;
  if (files.length) {
    const j = await post({ action: "sign", files: files.map(f => f.name) });
    if (!j.ok) throw Error("sign failed");
    for (const f of files) { try { await upload(j.urls, f.name, f.mime); f.mime === "video/webm" ? (video = f.name) : shots.push(f.name); } catch (e) { console.log("skip", f.name, e.message); } }
  }
  console.log("result", res.status, res.reason || "");
  for (let i = 0; i < 3; i++) { const j = await post({ action: "finish", ...res, shots, video }); if (j.ok) return; await sleep(1500); }
}

function classify(err) {
  const m = String(err?.message || err);
  if (/ERR_NAME_NOT_RESOLVED/.test(m)) return "dns";
  if (/ERR_CERT|SSL/.test(m)) return "ssl";
  if (/Timeout|timeout/.test(m)) return "timeout";
  if (/ERR_CONNECTION|ERR_EMPTY|ERR_ABORTED|ERR_TOO_MANY/.test(m)) return "refused";
  return "error";
}

async function main() {
  await mkdir(DIR, { recursive: true });
  const browser = await chromium.launch({ args: ["--disable-blink-features=AutomationControlled", "--no-sandbox"] });
  const ctx = await browser.newContext({
    viewport: { width: W, height: H }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ar-EG", timezoneId: "Africa/Cairo",
    userAgent: "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
    recordVideo: { dir: DIR, size: { width: W, height: H } },
  });
  await ctx.addInitScript(() => { Object.defineProperty(navigator, "webdriver", { get: () => undefined }); });
  const page = await ctx.newPage();
  // كل الخطوط والصور اللي الصفحة حمّلتها، عشان نحطها جوه النسخة (من غير ما نعتمد على الموقع الأصلي)
  const RES = new Map();
  page.on("response", async r => { try {
    const ct = (r.headers()["content-type"] || "").split(";")[0], u = r.url();
    if (r.status() !== 200 || !/^(font\/|application\/font|application\/x-font|application\/vnd\.ms-fontobject|image\/(?!svg\+xml$))/.test(ct) && !/\.(woff2?|ttf|otf)(\?|$)/i.test(u) && ct !== "image/svg+xml") return;
    const b = await r.body(); if (b.length < 600_000) RES.set(u, { ct: ct || "application/octet-stream", b });
  } catch {} });
  const shotNames = [];
  const snap = async n => { await page.screenshot({ path: `${DIR}/s${n}.jpg`, type: "jpeg", quality: 80 }); shotNames.push({ name: `s${n}.jpg`, mime: "image/jpeg" }); };
  let blocked = null;
  try {
    const resp = await page.goto(SITE_URL, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
    await sleep(1500);
    // إغلاق نوافذ الموافقة الشائعة (من غير ما نكسر الصفحة لو مفيش)
    await page.evaluate(() => { for (const b of document.querySelectorAll("button,a,[role=button]")) { if (/^(accept( all)?|i agree|agree|ok|got it|موافق|قبول|حسنا|تمام)$/i.test((b.textContent || "").trim())) { b.click(); break; } } }).catch(() => {});

    const status = resp?.status() ?? 0;
    const info = await page.evaluate(() => ({
      title: document.title || "", text: (document.body?.innerText || "").slice(0, 4000), len: (document.body?.innerText || "").trim().length,
      pass: !!document.querySelector("input[type=password]"), imgs: document.images.length, url: location.href,
      frames: [...document.querySelectorAll("iframe")].map(f => f.src || "").join(" "),
    }));
    const hay = info.title + " " + info.text + " " + info.frames;
    if (RE.captcha.test(hay)) blocked = ["captcha", "الموقع طالب تحقق CAPTCHA"];
    else if (RE.bot.test(hay) || [401, 403, 429].includes(status) || (status === 503 && /cloudflare/i.test(hay))) blocked = ["bot", `الموقع حاجب السيرفرات (HTTP ${status})`];
    else if (RE.geo.test(hay)) blocked = ["geo", "الموقع مش متاح خارج بلد معينة"];
    else if (info.pass && info.len < 1500 || /\/(login|signin|sign-in|accounts)\b/i.test(new URL(info.url).pathname)) blocked = ["login", "الصفحة محتاجة تسجيل دخول"];
    else if (status >= 400) blocked = ["error", `الموقع رجّع خطأ HTTP ${status}`];
    else if (info.len < 120 && info.imgs < 2) blocked = ["empty", "الصفحة طلعت فاضية (غالبًا الموقع بيمنع الأدوات الآلية)"];

    console.log(`::notice::page status=${status} len=${info.len} imgs=${info.imgs} blocked=${blocked ? blocked[0] : "no"}`);
    if (blocked) { await snap(1); await ctx.close(); await browser.close(); return finish({ status: "blocked", reason: blocked[0], detail: blocked[1] }, shotNames); }

    // نزول بالراحة: ٤ نقاط، وقفة ثانية ونص عند كل نقطة ولقطة
    const max = await page.evaluate(() => Math.max(0, document.documentElement.scrollHeight - innerHeight));
    const stops = (max < 120 ? [0] : [0, .36, .64, .92]).map(r => Math.round(max * r)), t0 = Date.now(); // صفحة من شاشة واحدة: لقطة واحدة بس
    for (let i = 0; i < stops.length; i++) {
      while (Date.now() - t0 < 40000) {
        const y = await page.evaluate(() => scrollY);
        if (Math.abs(y - stops[i]) < 12) break;
        await page.mouse.wheel(0, Math.sign(stops[i] - y) * Math.min(Math.abs(stops[i] - y), 45));
        await sleep(55);
      }
      await sleep(1500);
      await snap(i + 1);
    }
    await sleep(800);
    // ===== نسخ الصفحة بكل الطرق ثم اختيار الأقرب للأصل =====
    // الأصل (اللي اتسجّل) = s1..sN.jpg. المرشحين: A الـHTML الخام بسكربتاته، B اللقطة المرسومة، C اللقطة + إظهار عناصر الأنيميشن.
    console.log(`::notice::scrolled stops=${stops.length}`);
    const cands = {}; let N = 0; const REC = {};
    try {
      cands.A = (await resp.text()).replace(/<base\b[^>]*>/gi, "");
      N = await page.evaluate(STAMP).catch(() => 0);
      const Bx = await page.evaluate(async () => {
        // فك الصور الكسولة وكل مصادرها
        for (const e of document.querySelectorAll("[data-src],[data-lazy-src],[data-original],[data-srcset],[data-lazy-srcset],[data-bg],[data-background-image],[data-lazy-background]")) {
          const s = e.dataset.src || e.dataset.lazySrc || e.dataset.original, ss = e.dataset.srcset || e.dataset.lazySrcset, bg = e.dataset.bg || e.dataset.backgroundImage || e.dataset.lazyBackground;
          if (s && e.tagName === "IMG") e.setAttribute("src", s); if (s && e.tagName === "SOURCE") e.setAttribute("srcset", s); if (ss) e.setAttribute("srcset", ss); if (bg) e.style.backgroundImage = /^url\(/.test(bg) ? bg : `url("${bg}")`;
        }
        document.querySelectorAll("img[loading=lazy]").forEach(i => i.removeAttribute("loading"));
        // الصور الحالية: نثبّت المصدر اللي اتحمّل فعلًا (currentSrc)
        document.querySelectorAll("img").forEach(i => { if (i.currentSrc) { i.setAttribute("src", i.currentSrc); i.removeAttribute("srcset"); } });
        document.querySelectorAll("picture source").forEach(s => s.remove());
        const ok = new Set(); let css = "";
        const abs = (t, base) => t.replace(/url\(\s*(["']?)(?!data:|https?:|\/\/|#|about:)([^)"']+)\1\s*\)/gi, (m, q, u) => { try { return `url("${new URL(u, base).href}")`; } catch { return m; } });
        for (const sh of document.styleSheets) { try { const t = [...sh.cssRules].map(r => r.cssText).join("\n"); css += `/* ${sh.href || "inline"} */\n${abs(t, sh.href || document.baseURI)}\n`; ok.add(sh.ownerNode); } catch {} }
        const d = document.documentElement.cloneNode(true);
        d.querySelectorAll("script,noscript,meta[http-equiv],base,link[rel=preload],link[rel=modulepreload]").forEach(e => e.remove());
        d.querySelectorAll("*").forEach(e => { for (const a of [...e.attributes]) if (/^on/i.test(a.name)) e.removeAttribute(a.name); });
        const h = d.querySelector("head") || d.insertBefore(document.createElement("head"), d.firstChild);
        const tag = `<style>${css.replace(/<\/style/gi, "")}</style>`;
        h.insertAdjacentHTML("afterbegin", tag);
        const keep = "<!doctype html>" + d.outerHTML;
        // نسخة من غير الستايلات المكرّرة (الـCSS كله في style واحد بنفس الترتيب)
        const all = [...document.querySelectorAll("style,link[rel=stylesheet]")], mine = [...d.querySelectorAll("style,link[rel=stylesheet]")].filter(e => e !== h.firstChild);
        all.forEach((e, i) => { if (ok.has(e) && mine[i]) mine[i].remove(); });
        return { keep, dedupe: "<!doctype html>" + d.outerHTML };
      });
      const B = Bx.keep;
      cands.B = B; cands.F = Bx.dedupe.replace(/<\/head>/i, "<style>.elementor-invisible,.wow,.animated,[class*=animate],[class*=aos],[class*=reveal],[class*=fade]{visibility:visible!important;opacity:1!important}</style></head>");
      cands.C = B.replace(/<\/head>/i, "<style>.elementor-invisible,.wow,.animated,[class*=animate],[class*=aos],[class*=reveal],[class*=fade]{visibility:visible!important;opacity:1!important}[data-aos]{opacity:1!important;transform:none!important}</style></head>");
      const inl = h => { let total = 0, out = h;
        const items = [...RES].sort((x, y) => (/font|woff|ttf|otf/i.test(y[1].ct + y[0]) ? 1 : 0) - (/font|woff|ttf|otf/i.test(x[1].ct + x[0]) ? 1 : 0));
        for (const [u, { ct, b }] of items) { if (total + b.length > 7e6) continue; if (!out.includes(u) && !out.includes(u.replace(/&/g, "&amp;"))) continue;
          const d = `data:${ct};base64,${b.toString("base64")}`; total += b.length; out = out.split(u).join(d).split(u.replace(/&/g, "&amp;")).join(d); }
        return out; };
      cands.D = inl(B); cands.E = inl(cands.C); cands.G = inl(cands.F); delete cands.F;
    } catch (e) { console.log(`::notice::no snapshot ${e.message.split("\n")[0]}`); }
    // ===== الضغط على كل زرار وتسجيل اللي بيحصل ثم التراجع =====
    if (N) try {
      await page.evaluate(LIB);
      await page.route("**/*", r => { const q = r.request(); return q.isNavigationRequest() && q.frame() === page.mainFrame() && q.url().split("#")[0] !== page.url().split("#")[0] ? r.abort() : r.continue(); });
      ctx.on("page", p => p.close().catch(() => {}));
      await page.evaluate(() => scrollTo(0, 0)); await sleep(500);
      const ign = await page.evaluate(() => window.__idle());
      const t1 = Date.now(); let size = 0, real = 0;
      for (let i = 0; i < N && Date.now() - t1 < 100000 && size < 600000; i++) {
        let muts = await page.evaluate(([i, ign]) => window.__probe(i, ign), [i, ign]).catch(() => null);
        if (!(muts && muts.length)) { // ضغطة حقيقية بالماوس زي المستخدم (لو العنصر ظاهر)
          const r = await page.evaluate(i => { const e = document.querySelector('[data-cid="' + i + '"]'); if (!e) return null; e.scrollIntoView({ block: "center" }); const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2, b.width, b.height]; }, i).catch(() => null);
          if (r && r[2] > 1 && r[3] > 1) { await sleep(500); const pr = page.evaluate(([i, ign]) => window.__probe(i, ign, true), [i, ign]).catch(() => null); await sleep(150); await page.mouse.click(r[0], r[1]).catch(() => {}); muts = await pr; real++; }
        }
        if (muts && muts.length && muts.length < 400) { REC[i] = muts; size += JSON.stringify(muts).length; await page.evaluate(m => window.__apply(m, false), muts).catch(() => {}); await sleep(250); }
      }
      console.log(`::notice::interactions ${Object.keys(REC).length}/${N} (real clicks tried ${real})`);
    } catch (e) { console.log(`::notice::probe failed ${String(e.message).split("\n")[0].slice(0, 120)}`); }
    const vpath = await page.video().path();
    await ctx.close();
    // تقييم كل مرشح: نرسمه تحت عنوان ثابت ونقارن اللقطات بالأصل
    let best = null;
    const TEST = "https://msaa48.github.io/demos/private/_t/";
    const orig = [];
    for (let i = 1; i <= shotNames.length; i++) try { orig.push((await readFile(`${DIR}/s${i}.jpg`)).toString("base64")); } catch {}
    const cmp = await browser.newPage();
    const diff = async (a, b) => cmp.evaluate(async ([a, b]) => {
      const load = s => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.src = "data:image/jpeg;base64," + s; });
      const [x, y] = await Promise.all([load(a), load(b)]), W = 160, Hh = 340, g = i => { const c = document.createElement("canvas"); c.width = W; c.height = Hh; const t = c.getContext("2d"); t.drawImage(i, 0, 0, W, Hh); return t.getImageData(0, 0, W, Hh).data; };
      const p = g(x), q = g(y); let s = 0; for (let k = 0; k < p.length; k += 4) s += Math.abs(p[k] - q[k]) + Math.abs(p[k + 1] - q[k + 1]) + Math.abs(p[k + 2] - q[k + 2]); return s / (p.length / 4) / 765;
    }, [a, b]);
    for (const [k, raw] of Object.entries(cands)) {
      if (!raw || raw.length > 14e6) continue;
      const html = raw.replace(/<head[^>]*>/i, m => m + `<base href="${SITE_URL}">`);
      const c2 = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ar-EG", userAgent: "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36" });
      try {
        const p2 = await c2.newPage();
        await p2.route(TEST, r => r.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: html }));
        await p2.goto(TEST, { waitUntil: "domcontentloaded", timeout: 30000 });
        await p2.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {}); await sleep(2000);
        let tot = 0, n = 0;
        for (let i = 0; i < orig.length; i++) {
          await p2.evaluate(y => scrollTo(0, y), stops[i]); await sleep(1200);
          const shot = (await p2.screenshot({ type: "jpeg", quality: 70 })).toString("base64");
          tot += await diff(orig[i], shot); n++;
        }
        const score = n ? tot / n : 1; console.log(`::notice::candidate ${k} ${score.toFixed(4)} len=${html.length}`);
        const adj = score - ("DEG".includes(k) ? 0.002 : 0); if (!best || adj < best.adj) best = { k, score, adj, html };
      } catch (e) { console.log(`::notice::candidate ${k} failed ${e.message.split("\n")[0]}`); }
      await c2.close().catch(() => {});
    }
    if (best && best.k !== "A" && Object.keys(REC).length) {
      const j = JSON.stringify(REC).replace(/</g, "\\u003c");
      best.html = best.html.replace(/<\/body>/i, () => `<script type="application/json" id="__rec">${j}</script><script src="../replay.js"></scr` + `ipt><meta name="x-interact" content="${Object.keys(REC).length}:${N}"></body>`);
    }
    if (best) { await writeFile(`${DIR}/page.html`, best.html.replace(/<head[^>]*>/i, m => m + `<meta name="x-clone" content="${best.k}:${best.score.toFixed(3)}">`)); shotNames.push({ name: "page.html", mime: "text/html" }); }
    await browser.close();
    const files = [...shotNames];
    const size = (await stat(vpath)).size;
    if (size < 14 * 1024 * 1024) { await copyFile(vpath, `${DIR}/video.webm`); files.push({ name: "video.webm", mime: "video/webm" }); }
    return finish({ status: "done" }, files);
  } catch (e) {
    const reason = classify(e);
    try { await snap(1); } catch {}
    await ctx.close().catch(() => {}); await browser.close().catch(() => {});
    return finish({ status: reason === "error" ? "failed" : "blocked", reason, detail: String(e.message || e).split("\n")[0].slice(0, 200) }, shotNames);
  }
}
main().catch(async e => { console.log(`::notice::main failed ${String(e.message || e).split("\n")[0].slice(0, 180)}`); console.error(e); await finish({ status: "failed", reason: "error", detail: String(e.message || e).slice(0, 200) }).catch(() => {}); process.exit(0); });
