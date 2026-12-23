// ديمو الصيدليات — صفحة واحدة لكل صيدلية: الرئيسية + الأقسام + المساعد
// البيانات من data.json والصور من media.json، والمساعد من دالة sales-chat بقواعد نوع «pharmacies» في types.json
(async()=>{
const ME=document.currentScript.src;
const API="https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/sales-chat";
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const get=async u=>{const r=await fetch(u,{cache:"no-store"});if(!r.ok)throw 0;return r.json()};

const IC={
 phone:'<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
 chat:'<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5a8.4 8.4 0 0 1-.9-3.8 8.4 8.4 0 0 1 8.5-8.5 8.4 8.4 0 0 1 8.5 8.5z"/></svg>',
 app:'<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M11 18h2"/></svg>',
 truck:'<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 3h13v13H1z"/><path d="M14 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="17.5" cy="18.5" r="2.5"/></svg>',
 bp:'<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2-5 3 10 2-5h7"/></svg>',
 pill:'<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="8" width="20" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M9 9l6 6"/></svg>',
 pin:'<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
};
const ic=k=>IC[k]||IC.pill;
const norm=s=>String(s||"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[؟?.,،!]/g," ").toLowerCase();

/* ---------- الديمو ---------- */
let D=window.PREVIEW||await get("data.json").catch(()=>null);
if(!D){document.body.innerHTML='<p style="font-family:sans-serif;padding:20px">مفيش بيانات للصيدلية دي.</p>';return}
let MED=window.MEDIA||await get("media.json").catch(()=>({}));
const COL=D.colors||{};
const P=/^#[0-9a-f]{6}$/i.test(COL.p||"")?COL.p:"#f2811d";
const DK=/^#[0-9a-f]{6}$/i.test(COL.d||"")?COL.d:"#0e4f4f";
const BGS=/^#[0-9a-f]{6}$/i.test(COL.bg||"")?COL.bg:"#f6f8f7";
const logo=MED.logo||"", hero=MED.hero||"", gal=(MED.gallery||[]).filter(Boolean);
const live=D.live===true&&!!(D.whatsapp||"").match(/^\d{10,}$/);
const wa=live?"https://wa.me/"+D.whatsapp:"";
const hotline=(D.phone||"").replace(/\s/g,"");
const sections=D.sections||[], items=sections.flatMap(s=>(s.items||[]).map(i=>({...i,sec:s.name})));
const branches=D.branches||[], services=D.services||[];

document.title=D.name+(live?"":" — نموذج تجريبي");
document.head.insertAdjacentHTML("beforeend",
`<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap">
<style>
:root{--p:${P};--d:${DK};--bg:${BGS};--ink:#12211f;--mut:#5c6b68;--line:#e2e8e6;--card:#fff;--r:18px}
*{box-sizing:border-box}
html,body{margin:0}
body{font-family:Tajawal,Cairo,system-ui,sans-serif;background:var(--bg);color:var(--ink);line-height:1.65;padding-bottom:76px;-webkit-text-size-adjust:100%}
img{max-width:100%;display:block}
a{color:inherit;text-decoration:none}
button{font:inherit;cursor:pointer;border:0}
.wrap{max-width:760px;margin:auto;padding:0 16px}
.demo{background:linear-gradient(90deg,var(--d),#123c3a);color:#fff;font-size:13px;text-align:center;padding:7px 12px;letter-spacing:.2px}
.demo b{color:#ffd9b0}
header{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.94);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.hd{display:flex;align-items:center;gap:10px;padding:10px 16px;max-width:760px;margin:auto}
.hd img{width:44px;height:44px;border-radius:12px;object-fit:contain;background:#fff}
.hd b{font-size:17px;font-weight:800;line-height:1.2}
.hd small{display:block;color:var(--mut);font-weight:500;font-size:12px}
.hd .sp{flex:1}
.nav{display:flex;gap:6px;overflow:auto;padding:0 16px 8px;max-width:760px;margin:auto;scrollbar-width:none}
.nav::-webkit-scrollbar{display:none}
.nav a{white-space:nowrap;font-size:14px;font-weight:700;padding:7px 13px;border-radius:999px;background:#eef3f2;color:#2a3b38}
.nav a.on{background:var(--d);color:#fff}
.hx{display:inline-block;width:1em;height:1em;background:var(--p);clip-path:polygon(50% 0,93% 25%,93% 75%,50% 100%,7% 75%,7% 25%)}
.hero{position:relative;overflow:hidden;border-radius:0 0 26px 26px;background:var(--d)}
.hero>img{width:100%;height:min(42vh,320px);object-fit:cover;opacity:.95}
.hero .ov{position:absolute;inset:0;background:linear-gradient(180deg,rgba(9,45,44,.02) 0%,rgba(9,45,44,.18) 42%,rgba(9,45,44,.88) 100%)}
.hero .in{position:absolute;inset:auto 0 0;padding:16px 16px 56px;color:#fff}
.hero .hr{display:flex;align-items:center;gap:12px}
.hero .lg{flex:0 0 auto;width:58px;height:58px;border-radius:15px;background:#fff;padding:4px;box-shadow:0 8px 22px #0005}
.hero .sl{display:block;font-size:13px;font-weight:700;color:#ffd9b0;margin-top:2px}
.hd-call{display:inline-flex;align-items:center;gap:6px;background:var(--p);color:#231202;font-weight:800;padding:9px 12px;border-radius:11px;font-size:14px}
.cta a svg,.cta button svg,.bar svg{width:17px;height:17px;flex:0 0 auto}
.bar button,.bar a{gap:7px}
.hero h1{margin:0;font-size:clamp(26px,7vw,38px);font-weight:800;line-height:1.15;text-shadow:0 2px 14px #0006}
.hero p{margin:6px 0 0;font-size:15px;color:#e8f2f0;max-width:34em}
.chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
.chips span{font-size:12.5px;font-weight:700;padding:6px 11px;border-radius:999px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.28);backdrop-filter:blur(4px)}
.cta{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:14px}
.cta a,.cta button{display:flex;align-items:center;justify-content:center;gap:7px;padding:13px 10px;border-radius:14px;font-weight:800;font-size:15px;text-align:center}
.cta .a1{background:var(--p);color:#231202;box-shadow:0 8px 18px #f2811d44}
.cta .a2{background:#eef3f2;color:#123c3a;border:1px solid var(--line)}
.cta .a2b{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:7px;padding:12px;border-radius:14px;font-weight:800;font-size:15px;background:#fff;color:var(--d);border:1.5px solid var(--d)}
.quick{background:#fff;border:1px solid var(--line);border-radius:20px;padding:14px;margin-top:-38px;position:relative;z-index:2;box-shadow:0 14px 34px #0e4f4f1a}
.quick .tl{margin:8px 0 0;font-size:14.5px;color:var(--mut)}
.chips2{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.chips2 span{font-size:12px;font-weight:700;padding:5px 10px;border-radius:999px;background:#f1f5f4;color:#20302e;border:1px solid var(--line)}
.cta .wide{grid-column:1/-1}
.open{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;background:#e9f7ee;color:#166534;border-radius:999px;padding:4px 10px;margin-top:10px}
.open i{width:8px;height:8px;border-radius:50%;background:#22c55e;display:inline-block}
.open.shut{background:#fef2f2;color:#991b1b}.open.shut i{background:#ef4444}
h2.sec-t{font-size:20px;font-weight:800;margin:26px 0 12px;display:flex;align-items:center;gap:9px}
h2.sec-t .hx{width:14px;height:14px}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media(min-width:640px){.grid2{grid-template-columns:repeat(4,1fr)}}
.srv{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:14px 12px;text-align:center}
.srv .ic{width:40px;height:40px;margin:0 auto 8px;border-radius:12px;background:#fff4e9;display:grid;place-items:center;font-size:19px}
.srv b{font-size:14px;display:block;line-height:1.35}
.srv small{color:var(--mut);font-size:12px;display:block;margin-top:3px}
.cats{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media(min-width:640px){.cats{grid-template-columns:repeat(3,1fr)}}
.cat-c{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:14px;display:flex;flex-direction:column;gap:6px;transition:.18s}
.cat-c:hover{transform:translateY(-2px);box-shadow:0 10px 24px #0e4f4f14}
.cat-c .hx{width:22px;height:22px}
.cat-c b{font-size:15.5px}
.cat-c small{color:var(--mut);font-size:12.5px}
.cat-c .go{margin-top:auto;color:var(--d);font-weight:800;font-size:13px}
.why{background:linear-gradient(135deg,var(--d),#0a3d3b);color:#fff;border-radius:22px;padding:18px;margin-top:22px}
.why h3{margin:0 0 10px;font-size:18px}
.why ul{margin:0;padding:0;list-style:none;display:grid;gap:8px}
.why li{display:flex;gap:9px;font-size:14px;color:#dff0ec}
.why li .hx{flex:0 0 12px;width:12px;height:12px;margin-top:6px}
.br{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:13px 14px;margin-bottom:9px;display:flex;gap:11px;align-items:flex-start}
.br .hx{flex:0 0 16px;width:16px;height:16px;margin-top:5px}
.br b{font-size:14.5px;display:block}
.br small{color:var(--mut);font-size:13px}
.gal{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
.gal img{width:100%;height:130px;object-fit:cover;border-radius:14px}
.gal img:first-child{grid-column:1/-1;height:190px}
footer{margin-top:26px;padding:20px 0 26px;border-top:1px solid var(--line);color:var(--mut);font-size:13px;text-align:center}
footer a{color:var(--d);font-weight:700}
.bar{position:fixed;inset-inline:0;bottom:0;z-index:30;background:rgba(255,255,255,.97);backdrop-filter:blur(10px);border-top:1px solid var(--line);display:flex;gap:8px;padding:9px 12px;max-width:760px;margin:auto}
.bar button,.bar a{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:12px;border-radius:13px;font-weight:800;font-size:14.5px}
.bar .m{background:var(--p);color:#231202}
.bar .s{background:#eef3f2;color:#123c3a}
/* الأقسام */
.srch{position:relative;margin:14px 0 6px}
.srch input{width:100%;padding:13px 42px 13px 14px;border-radius:14px;border:1px solid var(--line);background:#fff;font:inherit;font-size:15px;outline:none}
.srch input:focus{border-color:var(--p);box-shadow:0 0 0 3px #f2811d22}
.srch span{position:absolute;inset-inline-start:14px;top:12px;color:var(--mut)}
.sec-blk{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:14px;margin-bottom:11px}
.sec-blk h3{margin:0 0 2px;font-size:17px;display:flex;align-items:center;gap:8px}
.sec-blk h3 .hx{width:13px;height:13px}
.sec-blk p.tag{margin:0 0 10px;color:var(--mut);font-size:13px}
.it{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-top:1px dashed #e6ecea;font-size:14.5px}
.it:first-of-type{border-top:0}
.it small{color:var(--mut);display:block;font-size:12.5px}
.it .add{flex:0 0 auto;background:#eef3f2;color:#123c3a;border-radius:10px;padding:4px 10px;font-size:12.5px;font-weight:800}
.none{color:var(--mut);padding:16px;text-align:center;font-size:14px}
/* المساعد */
.chat{display:flex;flex-direction:column;gap:10px;padding:14px 0 8px;min-height:30vh}
.msg{max-width:86%;padding:11px 14px;border-radius:16px;font-size:14.5px;white-space:pre-wrap;line-height:1.6}
.msg.bot{background:#fff;border:1px solid var(--line);border-end-start-radius:5px;align-self:flex-start}
.msg.me{background:var(--d);color:#fff;border-end-end-radius:5px;align-self:flex-end}
.sug{display:flex;gap:7px;flex-wrap:wrap;padding:2px 0 10px}
.sug button{background:#fff;border:1px solid var(--line);border-radius:999px;padding:7px 12px;font-size:13px;font-weight:700;color:#2a3b38}
.sug button:hover{border-color:var(--p)}
.inp{display:flex;gap:8px;position:sticky;bottom:70px;background:var(--bg);padding:8px 0}
.inp input{flex:1;padding:13px 14px;border-radius:14px;border:1px solid var(--line);background:#fff;font:inherit;font-size:15px;outline:none}
.inp input:focus{border-color:var(--p)}
.inp button{background:var(--p);color:#231202;font-weight:800;border-radius:14px;padding:0 18px}
.hint{font-size:12.5px;color:var(--mut);text-align:center;padding:4px 0 0}
/* سيموليشن واتساب */
#sim{position:fixed;inset:0;z-index:60;background:#e9e4dc;color:#111;overflow:auto}
#sim .top{background:#0b4f4a;color:#fff;padding:14px 16px;font-weight:800;display:flex;gap:10px;align-items:center}
#sim .note{background:#fff6d8;padding:12px 14px;font-size:13px;line-height:1.6}
#sim .bub{background:#dcf8c6;margin:14px;padding:13px;border-radius:14px 14px 4px 14px;white-space:pre-wrap;font-size:14.5px;box-shadow:0 1px 2px #0002}
#sim .ft{padding:0 14px 24px;text-align:center}
#sim .ft button{background:#0b4f4a;color:#fff;padding:12px 22px;border-radius:12px;font-weight:800}
.cat-h{text-align:center;padding:34px 16px 10px}
.cat-h .hex{width:46px;height:46px;display:inline-block;background:var(--p);clip-path:polygon(50% 0,93% 25%,93% 75%,50% 100%,7% 75%,7% 25%)}
.cat-h h1{margin:10px 0 2px;font-size:26px}
.cat-h p{margin:0;color:var(--mut);font-size:14px}
.cat-l{display:grid;gap:10px;padding:16px}
.cat-i{background:#fff;border:1px solid var(--line);border-radius:16px;padding:15px;display:flex;justify-content:space-between;align-items:center;font-weight:700}
.cat-i span{color:var(--d);font-size:13px}
</style>`);

const hero_img=hero?`<img src="${esc(hero)}" alt="${esc(D.name)}">`:"";
const status=()=>{
  const h=(D.hours||"")+" "+(D.open||"");
  if(/24|٢٤|مدار/.test(h))return `<span class="open"><i></i>فروع شغالة ٢٤ ساعة</span>`;
  const now=new Date(),mins=now.getHours()*60+now.getMinutes();
  const m=h.match(/(\d{1,2})\s*(?:ص|صباح)[^]*?(\d{1,2})\s*(?:م|مساء)/);
  if(m){let a=+m[1]*60,b=+m[2]*60+720;const ok=mins>=a&&mins<=b;return `<span class="open${ok?"":" shut"}"><i></i>${ok?"مفتوح دلوقتي":"مقفول دلوقتي"} — المواعيد: ${esc(D.hours)}</span>`}
  return D.hours?`<span class="open"><i></i>${esc(D.hours)}</span>`:"";
};
const phoneBtn=hotline?`<a class="a1" href="tel:${esc(hotline)}">${ic("phone")}<span>اطلب على ${esc(hotline)}</span></a>`:`<button class="a1" data-ask>${ic("chat")}<span>اسأل المساعد</span></button>`;
const appBtn=D.app?`<a class="a2" href="${esc(D.app)}" target="_blank" rel="noopener">${ic("app")}<span>${esc(D.appName||"تطبيق الصيدلية")}</span></a>`:`<button class="a2" data-ask>اسأل المساعد</button>`;

function homeView(){
 return `<div class="hero">${hero_img}<div class="ov"></div><div class="in wrap">
   <div class="hr"><div class="h1w"><h1>${esc(D.name)}</h1>${D.slogan?`<span class="sl">${esc(D.slogan)}</span>`:""}</div>${logo?`<img class="lg" src="${esc(logo)}" alt="${esc(D.name)}">`:""}</div>
 </div></div>
 <div class="wrap">
  <div class="quick">
   ${status()}
   ${D.tagline?`<p class="tl">${esc(D.tagline)}</p>`:""}
   <div class="chips2">${(D.chips||[]).map(c=>`<span>${esc(c)}</span>`).join("")}</div>
   <div class="cta">${phoneBtn}${appBtn}<a class="a2b wide" href="#ask">${ic("chat")}<span>اسأل المساعد عن أي حاجة</span></a></div>
  </div>
  ${services.length?`<h2 class="sec-t"><span class="hx"></span>خدمات الصيدلية</h2><div class="grid2">${services.map(s=>`<div class="srv"><div class="ic">${ic(s.icon)}</div><b>${esc(s.name)}</b>${s.note?`<small>${esc(s.note)}</small>`:""}</div>`).join("")}</div>`:""}
  <h2 class="sec-t"><span class="hx"></span>الأقسام</h2>
  <div class="cats">${sections.map(s=>`<a class="cat-c" href="#sections" data-cat="${esc(s.name)}"><span class="hx"></span><b>${esc(s.name)}</b><small>${esc(s.tagline||((s.items||[]).slice(0,3).map(i=>i.name).join("، ")))}</small><span class="go">شوف القسم →</span></a>`).join("")}</div>
  ${D.about?`<div class="why"><h3>${esc(D.aboutTitle||"ليه "+D.name+"؟")}</h3><ul>${(D.why||[D.about]).map(w=>`<li><span class="hx"></span><span>${esc(w)}</span></li>`).join("")}</ul></div>`:""}
  ${branches.length?`<h2 class="sec-t"><span class="hx"></span>فروعنا</h2>${branches.map(b=>`<div class="br"><span class="hx"></span><div><b>${esc(b.name)}</b><small>${esc(b.address||"")}${b.hours?" • "+esc(b.hours):""}</small></div></div>`).join("")}${D.branchesNote?`<p class="hint">${esc(D.branchesNote)}</p>`:""}`:""}
  ${gal.length?`<h2 class="sec-t"><span class="hx"></span>صور من الفروع</h2><div class="gal">${gal.slice(0,6).map(g=>`<img src="${esc(g)}" alt="" loading="lazy">`).join("")}</div>`:""}
  <footer>${esc(D.name)} — ${esc(D.address||"سوهاج")}<br>${hotline?`الخط الساخن <a href="tel:${esc(hotline)}">${esc(hotline)}</a>`:""}${D.fb?` • <a href="${esc(D.fb)}" target="_blank" rel="noopener">صفحة الفيسبوك</a>`:""}<br><span style="font-size:12px">الموقع ده نموذج تجريبي معمول بـ ❤️ ل${esc(D.name)}</span></footer>
 </div>`;
}

function sectionsView(){
 return `<div class="wrap">
  <h2 class="sec-t" style="margin-top:18px"><span class="hx"></span>الأقسام والمنتجات</h2>
  <div class="srch"><span>🔍</span><input id="q" type="search" placeholder="دوّر على صنف أو قسم… مثلاً: فيتامين، واقي شمس، أطفال"></div>
  <div id="sl">${sections.map(s=>`<div class="sec-blk" data-sec="${esc(s.name)}"><h3><span class="hx"></span>${esc(s.name)}</h3>${s.tagline?`<p class="tag">${esc(s.tagline)}</p>`:""}${(s.items||[]).map(i=>`<div class="it"><div><b>${esc(i.name)}</b>${i.note?`<small>${esc(i.note)}</small>`:""}</div></div>`).join("")}</div>`).join("")}</div>
  <div id="nores" class="none" hidden>مفيش حاجة بالاسم ده. اسأل المساعد أو كلّمنا على ${esc(hotline||"الخط الساخن")}.</div>
  <div class="why"><h3>مش لاقي حاجتك؟</h3><ul><li><span class="hx"></span><span>ابعتلنا اسم الدوا أو المستحضر والمساعد يوصلك بالقسم الصح.</span></li><li><span class="hx"></span><span>التوفر والسعر بنأكدهم في الفرع أو على الخط الساخن${hotline?" "+esc(hotline):""}.</span></li></ul><div class="cta" style="margin-top:12px"><a class="a1" href="#ask">💬 اسأل المساعد</a>${hotline?`<a class="a2" href="tel:${esc(hotline)}">📞 ${esc(hotline)}</a>`:""}</div></div>
 </div>`;
}

function askView(){
 return `<div class="wrap">
  <h2 class="sec-t" style="margin-top:18px"><span class="hx"></span>المساعد الذكي</h2>
  <p style="margin:0;color:var(--mut);font-size:13.5px">اسأل عن أي قسم أو مستحضر أو خدمة. المساعد بيرد من بيانات الصيدلية، ولو مش متأكد هيقولك تتأكد من الفرع.</p>
  <div class="chat" id="ch"></div>
  <div class="sug" id="sg">${(D.suggest||["عندكم حاجة للصداع؟","فيتامينات للاطفال","بتوصلوا للبيت؟","مواعيد الفروع"]).map(s=>`<button>${esc(s)}</button>`).join("")}</div>
  <div class="inp"><input id="qi" placeholder="اكتب سؤالك…"><button id="qs">اسأل</button></div>
  <p class="hint">المساعد مش بديل عن الصيدلي: مفيش جرعات ولا تشخيص، وده نموذج تجريبي.</p>
 </div>`;
}

const M=document.createElement("main");
const bar=document.createElement("div");bar.className="bar";
document.body.append(M);
const route=()=>{
  const h=(location.hash||"#home").replace("#","");
  M.innerHTML=h==="sections"?sectionsView():h==="ask"?askView():homeView();
  document.querySelectorAll(".nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+h));
  if(h==="sections"){bindSearch();const c=window.__cat;if(c){const el=[...document.querySelectorAll(".sec-blk")].find(x=>x.dataset.sec===c);if(el)el.scrollIntoView({block:"start"});window.__cat=null}}
  if(h==="ask")bindChat();
  document.body.append(bar);
  bar.innerHTML=`<button class="m" id="bar-ask">${ic("chat")}<span>اسأل المساعد</span></button>${hotline?`<a class="s" href="tel:${esc(hotline)}">${ic("phone")}<span>${esc(hotline)}</span></a>`:`<a class="s" href="#sections">الأقسام</a>`}`;
  document.querySelector("#bar-ask").onclick=()=>{location.hash="#ask"};
  window.scrollTo({top:0});
};

/* ---------- بحث الأقسام ---------- */
function bindSearch(){
  const q=document.querySelector("#q"),nores=document.querySelector("#nores");
  if(!q)return;
  q.oninput=()=>{
    const v=norm(q.value.trim());let any=false;
    document.querySelectorAll(".sec-blk").forEach(blk=>{
      let hitSec=!v||norm(blk.dataset.sec).includes(v);
      blk.querySelectorAll(".it").forEach(it=>{
        const ok=!v||hitSec||norm(it.textContent).includes(v);
        it.hidden=!ok;if(ok)any=true;
      });
      const shown=[...blk.querySelectorAll(".it")].some(it=>!it.hidden);
      blk.hidden=!shown;if(shown)any=true;
    });
    nores.hidden=any||!v;
  };
}

/* ---------- المساعد ---------- */
const contact=()=>{
  const parts=[];
  if(hotline)parts.push(`الخط الساخن ${hotline}`);
  if(D.app)parts.push(D.appName||"تطبيق الصيدلية");
  return parts.length?"كلّم الصيدلية على "+parts.join(" أو "):"كلّم الصيدلية مباشرة";
};
const SVC=/مواعيد|ميعاد|فاتح|بتقفل|بتفتح|شغالين|٢٤|24|توصيل|دليفري|بتوصل|توصلوا|فين|عنوان|فرع|فروع|تليفون|رقم|رقمكم|ابليكشن|تطبيق|اطلب|اوردر|أوردر|قياس|ضغط|سكر|خدمات|عروض|خصم/;
function local(text){
  const t=norm(text),out=[];
  const hit=items.filter(i=>norm(i.name).split(/\s+/).some(w=>w.length>2&&t.includes(w)));
  if(hit.length)return "عندنا في قسم "+hit[0].sec+":\n"+hit.slice(0,4).map(i=>"• "+i.name+(i.note?" — "+i.note:"")).join("\n")+"\nالتوفر والسعر بنأكدهم لك على "+ (hotline||"الخط الساخن") +".";
  const sec=sections.find(s=>t.includes(norm(s.name))||norm(s.name).split(/\s+/).some(w=>w.length>3&&t.includes(w)));
  if(sec)return "قسم "+sec.name+":\n"+(sec.items||[]).slice(0,5).map(i=>"• "+i.name).join("\n")+"\n"+(sec.tagline||"")+(hotline?"\nلو عايز تعرف المتوفر دلوقتي كلّمنا على "+hotline:"");
  if(/مواعيد|فاتح|بتقفل|بتفتح|شغالين|٢٤|24/.test(t)&&D.hours)return D.hours;
  if(/توصيل|دليفري|بتوصل|توصلوا/.test(t))return (D.delivery||"عندنا توصيل للبيت")+(hotline?" — اطلب على "+hotline:"");
  if(/فين|عنوان|فرع|فروع/.test(t))return branches.length?branches.map(b=>"• "+b.name+" — "+(b.address||"")).join("\n"):(D.address||contact());
  if(/تليفون|رقم|رقمكم/.test(t))return hotline?"الخط الساخن: "+hotline:contact();
  if(/تطبيق|ابليكشن|اطلب|اوردر|أوردر/.test(t))return D.delivery?D.delivery+"\n"+(D.app||""):contact();
  if(/جرعه|جرعة|دوا ايه|انصحني|اعمل ايه|تشخيص|حراره|حرارة/.test(t))return "دي حاجة الصيدلي يحددها مش المساعد. كلّمنا على "+(hotline||"الفرع")+" أو عدّي على أقرب فرع ونشوفها معاك.";
  if(/صداع|الم|وجع|برد|كحه|كحة/.test(t))return "لو تقصد حاجة للصداع أو البرد، عندنا في قسم الأدوية. بس الأفضل الصيدلي يشوف حالتك قبل ما تاخد أي دوا — كلّمنا على "+(hotline||"الفرع")+".";
  return "معنديش المعلومة دي. "+contact()+" وهنرد عليك.";
}
function bindChat(){
  const ch=document.querySelector("#ch"),inp=document.querySelector("#qi"),btn=document.querySelector("#qs"),sg=document.querySelector("#sg");
  const hist=[];
  const add=(who,text)=>{const d=document.createElement("div");d.className="msg "+(who==="me"?"me":"bot");d.textContent=text;ch.append(d);d.scrollIntoView({block:"end",behavior:"smooth"})};
  add("bot",`أهلاً بيك في ${D.name}\nاسألني عن أي قسم أو مستحضر أو خدمة، وأنا أوصلك بيه.`);
  const send=async q=>{
    if(!q||btn.disabled)return;btn.disabled=true;inp.value="";sg.style.display="none";
    add("me",q);hist.push({role:"user",text:q});
    let reply="";
    try{
      const r=await fetch(API,{method:"POST",signal:AbortSignal.timeout(20000),headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"pharmacies",site:{...D,logo:undefined,hero:undefined,gallery:undefined},messages:hist.slice(-10)})});
      const j=await r.json();if(j.ok!==false)reply=j.reply||"";
    }catch{}
    if(!reply)reply=local(q);
    hist.push({role:"model",text:reply});add("bot",reply);
    btn.disabled=false;
  };
  btn.onclick=()=>send(inp.value.trim());
  inp.onkeydown=e=>{if(e.key==="Enter")send(inp.value.trim())};
  sg.querySelectorAll("button").forEach(b=>b.onclick=()=>send(b.textContent));
}

/* ---------- التنقل ---------- */
const header=document.createElement("div");
header.innerHTML=`${live?"":`<div class="demo">ده <b>نموذج تجريبي</b> لموقع ${esc(D.name)} — مش الموقع الرسمي</div>`}
<header><div class="hd">${logo?`<img src="${esc(logo)}" alt="">`:""}<div><b>${esc(D.name)}</b><small>${esc(D.short||D.tagline||"صيدلية")}</small></div><span class="sp"></span>${hotline?`<a href="tel:${esc(hotline)}" class="hd-call">${ic("phone")}<span>${esc(hotline)}</span></a>`:""}</div>
<nav class="nav"><a href="#home">الرئيسية</a><a href="#sections">الأقسام</a><a href="#ask">المساعد الذكي</a>${branches.length?`<a href="#home" data-scroll="branches">الفروع</a>`:""}</nav></header>`;
document.body.prepend(header);
document.querySelectorAll("[data-cat]").forEach(()=>{});
document.addEventListener("click",e=>{
  const c=e.target.closest("[data-cat]");
  if(c){window.__cat=c.dataset.cat}
  if(e.target.closest("[data-ask]")){location.hash="#ask"}
  const sc=e.target.closest("[data-scroll]");
  if(sc&&location.hash.replace("#","")!=="home"){location.hash="#home"}
});
const ld={"@context":"https://schema.org","@type":"Pharmacy","name":D.name,"telephone":D.phone,"address":{"@type":"PostalAddress","addressLocality":"سوهاج","addressCountry":"EG","streetAddress":(branches[0]||{}).address||D.address||""},"url":location.href.split("#")[0]};
const sc=document.createElement("script");sc.type="application/ld+json";sc.textContent=JSON.stringify(ld);document.head.append(sc);
window.addEventListener("hashchange",route);
route();
})();
