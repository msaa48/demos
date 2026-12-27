(async()=>{
const ME=document.currentScript.src,API="https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/rest-admin",root=!!document.currentScript.dataset.root,base=root?"":"../";
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const get=u=>fetch(u,{cache:"no-store"}).then(r=>{if(!r.ok)throw 0;return r.json()});
const TH={"أحمر":["#b3261e","#fff8f3","#222"],"أسود وذهبي":["#c9a24b","#141414","#f4f1e8"],"أخضر":["#1f6f4a","#f4f8f2","#1b261f"],"برتقالي":["#e2650f","#fffaf2","#2b1d12"],"كحلي":["#1d3a6e","#f4f6fa","#141b2b"],"وردي":["#c2386b","#fff5f8","#33161f"]};
const ST={list:"قايمة",grid:"كروت مربعين",classic:"منيو كلاسيك"};
const D=root?null:window.PREVIEW||await get("data.json").catch(()=>null);
if(D?.voice===true&&!window.PREVIEW){const v=document.createElement("script");v.src=new URL("voice.js",ME);v.dataset.slug=new URL(document.baseURI).pathname.match(/\/restaurants\/([^\/]+)/)?.[1]||"";document.body.append(v)}
const hx=v=>/^#[0-9a-f]{6}$/i.test(v||"")?v:"",CC=D?.colors||{},[p0,bg0,fg0]=TH[D?.theme]||TH["كحلي"],p=hx(CC.p)||p0,bg=hx(CC.bg)||bg0,fg=hx(CC.fg)||fg0,cg=hx(CC.g),cy=hx(CC.y);
document.head.insertAdjacentHTML("beforeend",`<style>.gal{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;padding:0 12px;margin:18px 0}.gal img:first-child:nth-last-child(odd){grid-column:1/-1;height:190px!important}.gal img{width:100%!important;height:150px!important;margin:0!important;border-radius:14px!important;object-fit:cover}.c>img.logo{display:block;margin:0 auto 6px!important;width:84px!important;height:84px!important;border-radius:50%!important;object-fit:contain!important;background:#fff;border:3px solid var(--p);padding:3px}.c:has(>img.logo){display:grid;grid-template-columns:84px 1fr;column-gap:12px;align-items:center;text-align:start}.c:has(>img.logo)>img.logo{grid-row:1/3;margin:0!important}.c:has(>img.logo) h1{margin:0;font-size:1.35rem}.c:has(>img.logo) p{margin:4px 0 0}</style>`);
if(cg||cy)document.head.insertAdjacentHTML("beforeend",`<style>${cg?`main[class] h2{background:${cg};color:#fff;border:0;border-radius:8px;padding:8px 16px;display:block;text-shadow:none;transform:none}`:""}${cy?`main[class] .it button,main[class] .row button{background:${cy};color:${fg};box-shadow:none}`:""}</style>`);
document.head.insertAdjacentHTML("beforeend",`<style>:root{--p:${p};--bg:${bg};--fg:${fg}}*{box-sizing:border-box}body{margin:0;font-family:Cairo,system-ui,sans-serif;background:var(--bg);color:var(--fg);padding-bottom:80px}main{max-width:620px;margin:auto;padding:12px}button,input,textarea,select{font:inherit}button,.b{background:var(--p);color:#fff;border:0;border-radius:10px;padding:8px 14px;text-decoration:none;cursor:pointer}input,textarea,select{width:100%;padding:9px;margin:4px 0;border:1px solid #9996;border-radius:8px;background:#fff;color:#222}.hero{width:100%;height:220px;object-fit:cover}.logo{width:90px;height:90px;border-radius:50%;object-fit:cover}.c{text-align:center}h2{color:var(--p);border-bottom:2px solid var(--p)}.it{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px;margin:6px 0;border-radius:12px;background:#8881}.grid .sec{display:grid;grid-template-columns:1fr 1fr;gap:8px}.grid h2{grid-column:1/-1}.grid .it{flex-direction:column;text-align:center}.classic{font-family:serif}.classic h2{text-align:center}.classic .it{background:none;border-radius:0;border-bottom:1px dashed #888}.box{border:1px solid var(--p);border-radius:14px;padding:12px;margin:14px 0}.bar{position:fixed;bottom:0;inset-inline:0;padding:10px;background:var(--bg);display:flex;gap:8px;justify-content:center}#pn{position:fixed;inset:0;overflow:auto;background:#fff;color:#222;padding:14px;z-index:9;display:none}</style>`);
const M=document.createElement("main");document.body.append(M);
const gear=()=>{};
const dock=()=>{const md=document.querySelector("#media");if(!md||!M.querySelector("h1"))return false;const c=M.querySelector("h1").closest(".c"),lg=md.querySelector('img[style*="90px"]');md.querySelector('img[style*="260px"]')?.remove();if(lg&&c){lg.classList.add("logo");c.prepend(lg)}const gs=[...md.querySelectorAll('img[style*="calc(50%"]')];if(gs.length){const g=document.createElement("div");g.className="gal";g.append(...gs);const ss=M.querySelectorAll(".sec");(ss[ss.length-1]||M).after(g)}return true};
if(!dock()){const ob=new MutationObserver(()=>{if(dock())ob.disconnect()});ob.observe(document.body,{childList:true,subtree:true});setTimeout(()=>ob.disconnect(),15000)}
if(!D){
 const L=await get(base+"list.json").catch(()=>[]);
 M.innerHTML="<h1>المطاعم</h1>"+L.map(r=>`<p><a class="b" href="${base}${esc(r.slug)}/">${esc(r.name)}</a></p>`).join("");gear();
}else{
 const cart={},items=D.sections.flatMap(s=>s.items);
 document.title=D.name;
 M.className=D.style;
 const live=D.live===true&&!!D.whatsapp;
 M.innerHTML=(live?"":'<p class="box c"><b>ده نموذج تجريبي، مش الموقع الرسمي للمطعم</b></p>')+(D.hero?`<img class="hero" src="${esc(D.hero)}" alt="">`:"")+`<div class="c">${D.logo?`<img class="logo" src="${esc(D.logo)}" alt="">`:""}<h1>${esc(D.name)}</h1><p>${esc(D.about)}</p></div>`
 +D.sections.map(s=>`<div class="sec"><h2>${esc(s.name)}</h2>${s.items.map(i=>{const n=items.indexOf(i);return`<div class="it" data-s="${+i.serves||0}"><b>${esc(i.name)}</b>${i.desc||i.serves?`<small>${esc([i.desc,i.serves?"تكفي "+i.serves:""].filter(Boolean).join(" • "))}</small>`:""}<span>${i.price} ج</span><span><button data-n="${n}" data-d="-1">−</button> <span id="q${n}">0</span> <button data-n="${n}" data-d="1">+</button></span></div>`}).join("")}</div>`).join("")
 +`<div class="box">${D.hours?`<p>🕒 ${esc(D.hours)}</p>`:""}${D.address?`<p>📍 ${esc(D.address)}</p>`:""}${D.delivery?`<p>🛵 ${esc(D.delivery)}</p>`:""}${D.phone?`<p>📞 <a href="tel:${esc(D.phone)}">${esc(D.phone)}</a></p>`:""}</div>
 <div class="box"><b>اسأل المساعد</b><input id="ask" placeholder="مثلاً: البيتزا بكام؟"><button id="as">اسأل</button><p id="an"></p></div>`;
 document.body.insertAdjacentHTML("beforeend",'<div class="bar"><button id="od"></button></div>');
 const od=document.getElementById("od");
 const lines=()=>Object.entries(cart).filter(x=>x[1]).map(([n,q])=>[items[n],q]);
 const total=()=>lines().reduce((t,[i,q])=>t+i.price*q,0);
 const up=()=>od.textContent=`اطلب على واتساب — ${total()} ج`;up();
 M.addEventListener("click",e=>{const n=e.target.dataset.n;if(n===undefined)return;cart[n]=Math.max(0,(cart[n]||0)+ +e.target.dataset.d);M.querySelector("#q"+n).textContent=cart[n];up()});
 od.onclick=()=>{if(!total())return alert("ضيف صنف الأول");send(("طلب جديد:\n"+lines().map(([i,q])=>`${q} × ${i.name} = ${q*i.price} ج`).join("\n")+`\nالإجمالي: ${total()} ج (من غير التوصيل)${window.orderNote||""}\nالاسم:\nالعنوان:`))};
 const send=t=>{if(live)return void window.open(`https://wa.me/${D.whatsapp}?text=`+encodeURIComponent(t));
  const w=document.createElement("div");w.id="sim";w.style.cssText="position:fixed;inset:0;z-index:9;background:#e5ddd5;color:#111;overflow:auto";
  w.innerHTML=`<p style="background:#fff3c4;padding:12px;margin:0">دي تجربة. لما الموقع يشتغل فعليًا، الزر هيفتح واتساب المطعم</p><div style="background:#075e54;color:#fff;padding:12px">${esc(D.name)}</div><div style="background:#dcf8c6;margin:12px;padding:12px;border-radius:12px;white-space:pre-wrap">${esc(t)}</div><p class="c">الإجمالي من غير التوصيل • مفيش رسالة اتبعتت</p><p class="c"><button>رجوع للمنيو</button></p>`;
  w.querySelector("button").onclick=()=>w.remove();document.body.append(w)};
 window.sendMsg=send;
 const norm=s=>s.replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[؟?.,،!]/g," ").toLowerCase();
 const local=text=>{
  const q=norm(text),w=q.split(/\s+/).filter(x=>x.length>2).map(x=>x.replace(/^ال/,""));
  const hit=items.concat().filter(i=>norm(i.name).split(/\s+/).some(t=>w.includes(t.replace(/^ال/,""))));
  const sec=D.sections.find(s=>w.some(x=>norm(s.name).includes(x)));
  const f=a=>a.slice(0,4).map(i=>`${i.name}: ${i.price} ج`).join("\n")+(a.length>4?"\nتحب تعرف أكتر؟":"");
  return hit.length?f(hit):sec?f(sec.items):/مواعيد|ميعاد|فاتح|بتقفل|بتفتح/.test(q)&&D.hours?D.hours:/عنوان|فين|مكان/.test(q)&&D.address?D.address:/توصيل|دليفري/.test(q)&&D.delivery?D.delivery:/تليفون|رقم/.test(q)?D.phone:`معنديش المعلومة دي. ${contact()}`;
 };
 const hist=[],an=M.querySelector("#an"),inp=M.querySelector("#ask"),btn=M.querySelector("#as");an.style.whiteSpace="pre-wrap";
 const show=()=>an.textContent=hist.slice(-6).map(h=>(h.role==="user"?"أنت: ":"المساعد: ")+h.text).join("\n\n");
 const type=(location.href.match(/\/demos\/([a-z0-9-]+)\//)||[])[1]||"restaurants";
 // أسئلة الخدمة بتترد من بيانات المطعم بس، من غير الذكاء، عشان ما يألّفش
 const contact=()=>{const w=(D.whatsapp||"").replace(/^20/,"0"),p=D.phone||"";return p&&w&&p!==w?`كلّم المطعم على ${p} أو واتساب ${w}`:p||w?`كلّم المطعم تليفون أو واتساب على ${p||w}`:"اسأل المطعم مباشرة"};
 const SVC=/استلام|استلم|تيك ?اواي|من الفرع|تحضير|تجهيز|يجهز|جاهز|وقت قد|مواعيد|ميعاد|فاتح|بتقفل|بتفتح|شغالين|توصيل|دليفري|بتوصل|توصلوا|مناطق|اقل (مبلغ|طلب|اوردر)|حد ادني|مينيمم|تليفون|رقمكم|رقم المطعم|الرقم|موبايل|صاله|ترابيزه|اقعد|حجز|احجز|سفري|شحن|فيزا|الدفع/;
 const service=q=>{const t=norm(q),out=[];let miss=false;const add=(re,v)=>{if(re.test(t))v?out.push(v):miss=true};
  if(!SVC.test(t))return "";
  add(/استلام|استلم|تيك ?اواي|من الفرع|سفري/,D.pickup&&`الاستلام من الفرع ${D.pickup}`);
  add(/تحضير|تجهيز|يجهز|جاهز|وقت قد/,"");
  add(/مواعيد|ميعاد|فاتح|بتقفل|بتفتح|شغالين/,D.hours&&`مواعيد العمل: ${D.hours}`);
  if(/توصيل|دليفري|بتوصل|توصلوا|مناطق/.test(t)){const v=[D.delivery,D.areas&&`مناطق التوصيل: ${D.areas}`].filter(Boolean);if(/بكام|سعر|رسوم|مصاريف/.test(t)&&!D.delivery||!v.length)miss=true;else out.push(...v)}
  add(/اقل (مبلغ|طلب|اوردر)|حد ادني|مينيمم/,D.minOrder&&`أقل مبلغ للطلب: ${D.minOrder}`);
  add(/تليفون|رقمكم|رقم المطعم|الرقم|موبايل/,D.phone&&`رقم المطعم: ${D.phone}`);
  add(/صاله|ترابيزه|اقعد|حجز|احجز|شحن|فيزا|الدفع/,"");
  if(miss)out.push(`معنديش المعلومة دي. ${contact()}`);
  return out.join("\n")};
 // أي جملة خدمة يقولها الذكاء من نفسه بتتشال
 const clean=r=>r.split("\n").map(l=>l.split(/(?<=[.!؟?])\s+/).filter(x=>!SVC.test(norm(x))).join(" ")).filter(x=>x.trim()).join("\n");
 // لو الذكاء وقع: رشّح من المنيو بدل «معنديش»
 const pick=q=>/رشح|جعان|اكل|احسن|حلو|تنصح|عايز|اطلب/.test(norm(q))&&items.length?"أرشّحلك دول:\n"+items.slice(0,3).map(i=>`${i.name}: ${i.price} ج`).join("\n")+"\nتحب تعرف أكتر؟":"";
 const askBot=async(h,q)=>{const s=service(q);if(s)return s;let reply="";try{const r=await fetch(API.replace("rest-admin","sales-chat"),{method:"POST",signal:AbortSignal.timeout(20000),headers:{"Content-Type":"application/json"},body:JSON.stringify({type,site:D,messages:h.slice(-10)})});const j=await r.json();if(j.ok!==false)reply=j.reply||""}catch{}return clean(reply)||pick(q)||local(q)};
 window.askBot=askBot;
 btn.onclick=async()=>{const q=inp.value.trim();if(!q||btn.disabled)return;btn.disabled=true;inp.value="";hist.push({role:"user",text:q});show();
  hist.push({role:"model",text:await askBot(hist,q)});show();btn.disabled=false};
 inp.onkeydown=e=>{if(e.key==="Enter")btn.click()};
 gear();
 const pg=document.createElement("script");pg.src=new URL("pages.js",ME).href;pg.onload=()=>initPages(D,{g:cg,y:cy});document.body.append(pg);
 if(D.design){const h=document.createElement("script");h.src=new URL("designs.js",ME).href;h.onload=()=>{applyDesign(+D.design,M,D.photos||{});const k=document.createElement("script");k.src=new URL("skins.js",ME).href;k.onload=()=>applySkin(+D.design,M,D);document.body.append(k)};document.body.append(h)}
}
if(!root&&!window.PREVIEW){const h=document.createElement("script");h.src="../../shared.js";document.body.append(h)}
})();

const VOICE_BASE=document.currentScript.src;
if(location.pathname.includes("/taset-gamal/")){const m=document.createElement("script");m.src=new URL("../taset-gamal/menu.js",VOICE_BASE);document.body.append(m);const c=document.createElement("link");c.rel="stylesheet";c.href=new URL("../taset-gamal/style.css",VOICE_BASE);document.head.append(c);}
