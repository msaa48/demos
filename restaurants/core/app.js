(async()=>{
const API="https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/rest-admin",root=!!document.currentScript.dataset.root,base=root?"":"../";
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const get=u=>fetch(u,{cache:"no-store"}).then(r=>{if(!r.ok)throw 0;return r.json()});
const TH={"أحمر":["#b3261e","#fff8f3","#222"],"أسود وذهبي":["#c9a24b","#141414","#f4f1e8"],"أخضر":["#1f6f4a","#f4f8f2","#1b261f"],"برتقالي":["#e2650f","#fffaf2","#2b1d12"],"كحلي":["#1d3a6e","#f4f6fa","#141b2b"],"وردي":["#c2386b","#fff5f8","#33161f"]};
const ST={list:"قايمة",grid:"كروت مربعين",classic:"منيو كلاسيك"};
const D=root?null:await get("data.json").catch(()=>null);
const [p,bg,fg]=TH[D?.theme]||TH["كحلي"];
document.head.insertAdjacentHTML("beforeend",`<style>:root{--p:${p};--bg:${bg};--fg:${fg}}*{box-sizing:border-box}body{margin:0;font-family:Cairo,system-ui,sans-serif;background:var(--bg);color:var(--fg);padding-bottom:80px}main{max-width:620px;margin:auto;padding:12px}button,input,textarea,select{font:inherit}button,.b{background:var(--p);color:#fff;border:0;border-radius:10px;padding:8px 14px;text-decoration:none;cursor:pointer}input,textarea,select{width:100%;padding:9px;margin:4px 0;border:1px solid #9996;border-radius:8px;background:#fff;color:#222}.hero{width:100%;height:220px;object-fit:cover}.logo{width:90px;height:90px;border-radius:50%;object-fit:cover}.c{text-align:center}h2{color:var(--p);border-bottom:2px solid var(--p)}.it{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px;margin:6px 0;border-radius:12px;background:#8881}.grid .sec{display:grid;grid-template-columns:1fr 1fr;gap:8px}.grid h2{grid-column:1/-1}.grid .it{flex-direction:column;text-align:center}.classic{font-family:serif}.classic h2{text-align:center}.classic .it{background:none;border-radius:0;border-bottom:1px dashed #888}.box{border:1px solid var(--p);border-radius:14px;padding:12px;margin:14px 0}.bar{position:fixed;bottom:0;inset-inline:0;padding:10px;background:var(--bg);display:flex;gap:8px;justify-content:center}#pn{position:fixed;inset:0;overflow:auto;background:#fff;color:#222;padding:14px;z-index:9;display:none}</style>`);
const M=document.createElement("main");document.body.append(M);
const gear=()=>{M.insertAdjacentHTML("beforeend",'<p class="c"><button id="g" aria-label="إدارة">⚙</button></p><div id="pn"></div>');M.querySelector("#g").onclick=panel};
if(!D){
 const L=await get(base+"list.json").catch(()=>[]);
 M.innerHTML="<h1>المطاعم</h1>"+L.map(r=>`<p><a class="b" href="${base}${esc(r.slug)}/">${esc(r.name)}</a></p>`).join("");gear();
}else{
 const cart={},items=D.sections.flatMap(s=>s.items);
 document.title=D.name;
 M.className=D.style;
 M.innerHTML=(D.hero?`<img class="hero" src="${esc(D.hero)}" alt="">`:"")+`<div class="c">${D.logo?`<img class="logo" src="${esc(D.logo)}" alt="">`:""}<h1>${esc(D.name)}</h1><p>${esc(D.about)}</p></div>`
 +D.sections.map(s=>`<div class="sec"><h2>${esc(s.name)}</h2>${s.items.map(i=>{const n=items.indexOf(i);return`<div class="it"><b>${esc(i.name)}</b><span>${i.price} ج</span><span><button data-n="${n}" data-d="-1">−</button> <span id="q${n}">0</span> <button data-n="${n}" data-d="1">+</button></span></div>`}).join("")}</div>`).join("")
 +`<div class="box"><p>🕒 ${esc(D.hours)}</p><p>📍 ${esc(D.address)}</p><p>🛵 ${esc(D.delivery)}</p><p>📞 <a href="tel:${esc(D.phone)}">${esc(D.phone)}</a></p></div>
 <div class="box"><b>اسأل المساعد</b><input id="ask" placeholder="مثلاً: البيتزا بكام؟"><button id="as">اسأل</button><p id="an"></p></div>`;
 document.body.insertAdjacentHTML("beforeend",'<div class="bar"><button id="od"></button></div>');
 const od=document.getElementById("od");
 const lines=()=>Object.entries(cart).filter(x=>x[1]).map(([n,q])=>[items[n],q]);
 const total=()=>lines().reduce((t,[i,q])=>t+i.price*q,0);
 const up=()=>od.textContent=`اطلب على واتساب — ${total()} ج`;up();
 M.addEventListener("click",e=>{const n=e.target.dataset.n;if(n===undefined)return;cart[n]=Math.max(0,(cart[n]||0)+ +e.target.dataset.d);M.querySelector("#q"+n).textContent=cart[n];up()});
 od.onclick=()=>{if(!total())return alert("ضيف صنف الأول");window.open(`https://wa.me/${D.whatsapp}?text=`+encodeURIComponent("طلب جديد:\n"+lines().map(([i,q])=>`${q} × ${i.name} = ${q*i.price} ج`).join("\n")+`\nالإجمالي: ${total()} ج (من غير التوصيل)\nالاسم:\nالعنوان:`))};
 const norm=s=>s.replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[؟?.,،!]/g," ").toLowerCase();
 M.querySelector("#as").onclick=()=>{
  const q=norm(M.querySelector("#ask").value),w=q.split(/\s+/).filter(x=>x.length>2).map(x=>x.replace(/^ال/,""));
  const hit=items.concat().filter(i=>norm(i.name).split(/\s+/).some(t=>w.includes(t.replace(/^ال/,""))));
  const sec=D.sections.find(s=>w.some(x=>norm(s.name).includes(x)));
  const f=a=>a.map(i=>`${i.name}: ${i.price} ج`).join("، ");
  M.querySelector("#an").textContent=hit.length?f(hit):sec?f(sec.items):/مواعيد|ميعاد|فاتح|بتقفل|بتفتح/.test(q)&&D.hours?D.hours:/عنوان|فين|مكان/.test(q)&&D.address?D.address:/توصيل|دليفري/.test(q)&&D.delivery?D.delivery:/تليفون|رقم/.test(q)?D.phone:"مش عندي المعلومة دي، اسأل المطعم على واتساب";
 };
 gear();
}
async function panel(){
 const P=M.querySelector("#pn");P.style.display="block";
 P.innerHTML='<button id="x">إغلاق</button><input id="pw" type="password" placeholder="كلمة السر"><button id="in">دخول</button><p id="m"></p>';
 const $=s=>P.querySelector(s),say=t=>$("#m").textContent=t;
 $("#x").onclick=()=>P.style.display="none";
 let pw="";
 const call=b=>fetch(API,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:pw,...b})}).then(r=>r.json()).catch(()=>({error:"مفيش اتصال"}));
 $("#in").onclick=async()=>{pw=$("#pw").value;say("...");const j=await call({action:"check"});
  if(!j.ok)return say(j.error);
  if(!j.push)return say("مفتاح جيت هب مش مسموح له يكتب على ريبو demos. كلّم صاحب الموقع");
  form(await get(base+"list.json").catch(()=>[]));};
 function form(L){
  const F=[["name","اسم المطعم"],["slug","اسم اللينك بالإنجليزي (اختياري)"],["about","نبذة"],["phone","التليفون"],["whatsapp","الواتساب"],["address","العنوان"],["hours","المواعيد"],["delivery","التوصيل"]];
  const sel=(id,o)=>`<select id="${id}">${o.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join("")}</select>`;
  P.innerHTML=`<button id="x">إغلاق</button><p>عدّل مطعم موجود:</p>${sel("old",[["","➕ مطعم جديد"],...L.map(r=>[r.slug,r.name])])}${F.map(([k,t])=>`<input id="${k}" placeholder="${t}">`).join("")}
  <label>اللوجو<input id="logo" type="file" accept="image/*"></label><label>الصورة الكبيرة<input id="hero" type="file" accept="image/*"></label>
  <label>الألوان${sel("theme",Object.keys(TH).map(x=>[x,x]))}</label><label>الستايل${sel("style",Object.entries(ST))}</label>
  <b>المنيو</b><div id="ss"></div><button id="add">+ قسم</button><p id="m"></p><button id="go">احفظ وانشر</button>`;
  $("#x").onclick=()=>P.style.display="none";
  let cur={};
  const add=(s={items:[]})=>{const d=document.createElement("div");d.className="box";d.innerHTML='<input placeholder="اسم القسم"><textarea rows="5" placeholder="كل سطر: اسم الصنف - السعر"></textarea>';d.children[0].value=s.name||"";d.children[1].value=s.items.map(i=>`${i.name} - ${i.price}`).join("\n");$("#ss").append(d)};
  $("#add").onclick=()=>add();add();
  $("#old").onchange=async e=>{const s=e.target.value;if(!s)return form(L);cur=await get(base+s+"/data.json").catch(()=>null);if(!cur)return say("لسه بيتنشر، جرّب بعد دقيقة");F.forEach(([k])=>$("#"+k).value=cur[k]||"");$("#slug").value=s;$("#slug").readOnly=true;$("#theme").value=cur.theme;$("#style").value=cur.style;$("#ss").textContent="";cur.sections.forEach(add)};
  const pic=async(f,max)=>{if(!f)return;const b=await createImageBitmap(f),k=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement("canvas");c.width=b.width*k;c.height=b.height*k;c.getContext("2d").drawImage(b,0,0,c.width,c.height);return c.toDataURL("image/webp",.8)};
  const num=s=>s.replace(/[٠-٩]/g,c=>"٠١٢٣٤٥٦٧٨٩".indexOf(c));
  $("#go").onclick=async()=>{try{
   const d={logo:cur.logo,hero:cur.hero};F.forEach(([k])=>d[k]=$("#"+k).value.trim());
   d.theme=$("#theme").value;d.style=$("#style").value;d.slug=d.slug.toLowerCase()||"r-"+Date.now().toString(36);
   d.phone=num(d.phone).replace(/\D/g,"");d.whatsapp=num(d.whatsapp).replace(/\D/g,"");if(/^01\d{9}$/.test(d.whatsapp))d.whatsapp="2"+d.whatsapp;
   if(!d.name||d.whatsapp.length<10)throw"اكتب اسم المطعم ورقم الواتساب";
   d.sections=[...P.querySelectorAll("#ss .box")].map(b=>({name:b.children[0].value.trim(),items:num(b.children[1].value).split("\n").filter(x=>x.trim()).map(l=>{const m=l.match(/^(.+?)\s*[-–|:=]\s*(\d+(\.\d+)?)\s*(ج|جنيه)?\s*$/);if(!m)throw"السطر ده محتاج سعر: "+l;return{name:m[1].trim(),price:+m[2]}})})).filter(s=>s.items.length);
   if(!d.sections.length||d.sections.some(s=>!s.name))throw"ضيف قسم باسمه وفيه أصناف";
   $("#go").disabled=true;say("بنشر...");
   const j=await call({action:"publish",data:d,replace:!!$("#old").value,images:{logo:await pic($("#logo").files[0],400),hero:await pic($("#hero").files[0],1200)}});
   $("#go").disabled=false;
   if(!j.ok)return say(j.error);
   say("اتنشر ✅ استنى دقيقة أو اتنين: ");const a=document.createElement("a");a.href=j.url;a.textContent="افتح المطعم";$("#m").append(a);
  }catch(e){$("#go").disabled=false;say(typeof e==="string"?e:"حصلت مشكلة، جرّب صورة تانية")}};
 }
}
})();
