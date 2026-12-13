(async()=>{
const API="https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/",$=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const text=u=>fetch(u,{cache:"no-store"}).then(r=>r.ok?r.text():null).catch(()=>null),json=async u=>JSON.parse(await text(u));
let T=await json("types.json"),pw="",P=$("#pn");
$("#L").innerHTML=T.map(t=>`<a href="${t.dir}/">${esc(t.name)}</a>`).join("");
const call=b=>fetch(API+"hub-admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:pw,...b})}).then(r=>r.json()).catch(()=>({error:"مفيش اتصال"}));
const view=h=>{P.oninput=P.onchange=P.onclick=null;P.style.bottom="0";P.innerHTML='<button id="x">إغلاق</button>'+h+'<p id="m"></p>';$("#x").onclick=()=>P.style.display="none"};
const say=t=>$("#m").textContent=t,opt=a=>a.map(([v,n])=>`<option value="${esc(v)}">${esc(n)}</option>`).join("");
$("#g").onclick=()=>{P.style.display="block";if(pw)return home();view('<input id="pw" type="password" placeholder="كلمة السر"><button id="in">دخول</button>');
 $("#in").onclick=async()=>{pw=$("#pw").value;const j=await call({action:"check"});if(j.ok&&j.push)return home();say(j.error||"مفتاح جيت هب مالوش صلاحية كتابة على demos");pw=""}};
const page=(title,body)=>`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title></head><body>${body}</body></html>\n`;
function home(){
 view(`<h3>اختار النشاط</h3>${T.map((t,i)=>`<button data-i="${i}">${esc(t.name)}</button>`).join("")}<hr><input id="tn" placeholder="نوع نشاط جديد (مثلاً: عيادات)"><input id="td" placeholder="اسمه بالإنجليزي (clinics)"><button id="ta">ضيف النوع</button>`);
 P.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>type(T[b.dataset.i]));
 $("#ta").onclick=async()=>{const name=$("#tn").value.trim(),dir=$("#td").value.trim().toLowerCase();
  if(!name||!/^[a-z][a-z0-9-]{2,20}$/.test(dir)||T.some(t=>t.dir===dir))return say("اكتب اسم عربي واسم إنجليزي جديد");
  const next=[...T,{dir,name,kind:"menu"}];say("بنشر...");
  const j=await call({action:"publish",files:[{path:"types.json",content:JSON.stringify(next)},{path:dir+"/list.json",content:"[]"},{path:dir+"/index.html",content:page(name,'<script src="../restaurants/core/app.js" data-root="1"></scr'+'ipt>')}]});
  if(!j.ok)return say(j.error);T=next;home();say("اتضاف ✅ هيظهر في الرئيسية بعد دقيقتين")};
}
async function list(t){
 if(t.kind==="menu")return(await json(t.dir+"/list.json")||[]).map(r=>[r.slug,r.name]);
 if(t.kind==="education"){const d=new DOMParser().parseFromString(await text("education/index.html"),"text/html");return[...d.querySelectorAll("a")].map(a=>[a.getAttribute("href").replace("/",""),a.textContent])}
 const d=await fetch("https://api.github.com/repos/msaa48/demos/contents/realestate").then(r=>r.json());
 return Promise.all(d.filter(x=>x.type==="dir"&&x.name!=="core").map(async x=>{try{return[x.name,parse(await text("realestate/"+x.name+"/site.js")).SITE.name]}catch{return[x.name,x.name]}}));
}
async function type(t){
 view("<p>بحمّل...</p>");const L=await list(t).catch(()=>null);if(!L)return say("التحميل فشل، جرّب تاني");
 view(`<button id="back">رجوع</button><h3>${esc(t.name)}</h3><select id="old">${opt([["","➕ ديمو جديد"],...L])}</select><button id="open">افتح</button>`);
 $("#back").onclick=home;$("#open").onclick=()=>edit(t,$("#old").value,L).catch(e=>say("مقدرتش أفتحه: "+e.message));
}
const parse=js=>new Function(js+";return{SITE,UI,FAKE:typeof FAKE=='undefined'?{}:FAKE}")();
async function edit(t,slug,L){
 const menu=t.kind==="menu",base=t.dir+"/";let S,UI={},FAKE={};
 if(menu)S=slug?await json(base+slug+"/data.json"):{theme:"كحلي",style:"list",sections:[]};
 else{const o=parse(await text(base+(slug||(t.kind==="education"?"tafawoq":"haraa"))+"/site.js"));({UI,FAKE}=o);S=o.SITE;
  if(!slug){S={workerUrl:S.workerUrl,preparedBy:null};UI={sections:[],calls:[],chips:[],img:{}};}}
 const key=menu?"sections":S.courses||t.kind==="education"?"courses":"projects";
 const M=(slug&&await json(base+slug+"/media.json"))||{logo:S.logo,hero:S.hero};M.gallery=M.gallery||[];
 const fields=[["name","الاسم"],["about","نبذة"],["phone","التليفون"],["whatsapp","الواتساب"],["address","العنوان"],...(menu?[["hours","المواعيد"],["delivery","التوصيل"]]:[])];
 const re=t.kind==="realestate",mix=(a,b,k)=>"#"+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,"0")).join("");
 if(!menu&&!window.THEMES)await new Promise((ok,no)=>{const e=document.createElement("script");e.src=base+"core/themes.js";e.onload=ok;e.onerror=no;document.head.append(e)});
 const V=UI.vars||{},C=[["n","اللون الأساسي","#1d3a6e"],["n2","اللون الأغمق","#12254a"],["gd","لون التمييز","#f2a93b"]].map(([k,n,d])=>[k,n,/^#[0-9a-f]{6}$/i.test(V[k])?V[k]:d]);
 const extra=menu?"":`${[["short","الاسم القصير (اللوجو)",UI.short],["sub","الوصف تحت الاسم",UI.sub],["chips","الشرائح (مفصولة بفاصلة)",(UI.chips||[]).join("، ")],...(re?[["phone2","تليفون تاني",S.phone2]]:[])].map(([k,n,v])=>`<label>${n}<input id="x_${k}" value="${esc(v)}"></label>`).join("")}
 ${C.map(([k,n,v])=>`<label>${n}<input type="color" id="c_${k}" value="${v}" style="height:44px"></label>`).join("")}<label>التصميم<select id="design">${opt([["","زي ما هو"],["0","العادي"],...Array.from({length:THEMES.count},(_,i)=>[i+1,"تصميم "+(i+1)])])}</select></label>`;
 view(`<button id="back">رجوع</button><label style="position:sticky;top:-16px;display:block;background:#ffe9a8;padding:10px;z-index:1"><input type="checkbox" id="pv" style="width:auto"> معاينة حية وأنا بكتب</label>${slug?"":'<input id="slug" placeholder="اسم اللينك بالإنجليزي (اختياري)">'}${fields.map(([k,n])=>`<label>${n}<input id="f_${k}" value="${esc(S[k])}"></label>`).join("")}
 ${menu?`<label>الألوان<select id="theme">${opt(["أحمر","أسود وذهبي","أخضر","برتقالي","كحلي","وردي"].map(x=>[x,x]))}</select></label><label>الستايل<select id="style">${opt([["list","قايمة"],["grid","كروت"],["classic","كلاسيك"]])}</select></label><label><input type="checkbox" id="live" style="width:auto" ${S.live?"checked":""}> تشغيل فعلي (الزر يفتح واتساب الحقيقي، والرقم مؤكد)</label>`:""}
 ${extra}<div id="it"></div><button id="add">+ ${menu?"قسم":"عنصر"}</button>
 <label>اللوجو<input type="file" id="logo" accept="image/*"></label><label>الصورة الرئيسية<input type="file" id="hero" accept="image/*"></label><label>صور النشاط<input type="file" id="gal" accept="image/*" multiple></label><div id="imgs"></div>
 <button id="go">احفظ وانشر</button><div id="pvb" style="display:none;position:fixed;bottom:0;left:0;right:0;height:45%;background:#fff;border-top:3px solid #0f1a2b"></div>${slug&&!menu?`<a href="${base+slug}/#keys" target="_blank">مفاتيح الذكاء (افتح الصفحة واضغط ⚙)</a>`:""}`);
 $("#back").onclick=()=>type(t);
 if(menu){$("#theme").value=S.theme;$("#style").value=S.style}
 const items=[],add=(o={})=>{const f=document.createElement("fieldset");f.innerHTML=`<input placeholder="الاسم">${menu?"":'<input placeholder="جملة تعريفية">'}<textarea rows="5" placeholder="${menu?"كل سطر: الصنف - السعر":"كل معلومة في سطر"}"></textarea>${re?'<input placeholder="شروط الدفع (اختياري)"><input placeholder="التسليم (اختياري)">':""}${menu?"":'<label>صورة العنصر<input type="file" accept="image/*"></label><img style="height:60px" hidden><button class="ri" type="button">شيل صورة العنصر</button>'}<button class="del">حذف</button>`;
  const i=f.querySelectorAll("input"),a=f.querySelector("textarea"),r={o,i,a,img:(UI.img||{})[o.name]||""};i[0].value=o.name||"";if(!menu)i[1].value=o.tagline||"";
  a.value=menu?(o.items||[]).map(x=>x.name+" - "+x.price).join("\n"):(o.facts||[]).join("\n");
  if(re){i[2].value=o.payment||"";i[3].value=o.delivery||""}
  if(!menu){const im=f.querySelector("img"),show=()=>{im.hidden=!r.img;if(r.img)im.src=r.img.startsWith("data:")||/^https?:/.test(r.img)?r.img:base+slug+"/"+r.img};show();
   f.querySelector("[type=file]").onchange=async e=>{r.img=await pic(e.target.files[0],900);show()};f.querySelector(".ri").onclick=()=>{r.img="";show()}}
  f.querySelector(".del").onclick=()=>{f.remove();items.splice(items.indexOf(r),1)};items.push(r);$("#it").append(f)};
 (S[key]||[]).forEach(add);if(!slug)add();$("#add").onclick=()=>add();
 const pic=async(f,max)=>{const b=await createImageBitmap(f),k=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement("canvas");c.width=b.width*k;c.height=b.height*k;c.getContext("2d").drawImage(b,0,0,c.width,c.height);return c.toDataURL("image/webp",.8)};
 const thumbs=()=>{const box=$("#imgs");box.textContent="";[["logo",M.logo],["hero",M.hero],...M.gallery.map((g,i)=>[i,g])].forEach(([k,v])=>{if(!v)return;const d=document.createElement("div");d.innerHTML=`<img style="height:60px" src="${v.startsWith("data:")?v:base+slug+"/"+esc(v)}"><button>شيل الصورة</button>`;d.querySelector("button").onclick=()=>{typeof k==="number"?M.gallery.splice(k,1):M[k]="";thumbs()};box.append(d)})};
 thumbs();
 for(const k of["logo","hero"])$("#"+k).onchange=async e=>{M[k]=await pic(e.target.files[0],k==="logo"?400:1200);thumbs()};
 $("#gal").onchange=async e=>{for(const f of e.target.files)M.gallery.push(await pic(f,900));e.target.value="";thumbs()};
 const num=s=>s.replace(/[٠-٩]/g,c=>"٠١٢٣٤٥٦٧٨٩".indexOf(c));
 let auto="";
 const U0=JSON.stringify(UI);
 function collect(draft){
  UI=JSON.parse(U0);
  const d={...S};fields.forEach(([k])=>d[k]=$("#f_"+k).value.trim());
  d.phone=num(d.phone).replace(/\D/g,"");d.whatsapp=num(d.whatsapp).replace(/\D/g,"");if(/^01\d{9}$/.test(d.whatsapp))d.whatsapp="2"+d.whatsapp;
  if(draft)d.name=d.name||"اسم النشاط";
  if(!d.name)throw Error("اكتب الاسم");
  d[key]=items.filter(r=>r.i[0].value.trim()).map(r=>{const o={...r.o,name:r.i[0].value.trim()},lines=r.a.value.split("\n").map(x=>x.trim()).filter(Boolean);
   if(menu)o.items=lines.map(l=>{const m=num(l).match(/^(.+?)\s*[-–|:=]\s*(\d+(\.\d+)?)\s*(ج|جنيه)?$/);if(!m){if(draft)return null;throw Error("السطر ده محتاج سعر: "+l)}return{name:m[1].trim(),price:+m[2]}}).filter(Boolean);
   else{o.facts=lines;const g=r.i[1].value.trim();if(g)o.tagline=g;else delete o.tagline;if(re)[["payment",2],["delivery",3]].forEach(([k,n])=>{const v=r.i[n].value.trim();if(v)o[k]=v;else delete o[k]})}return o});
  if(!d[key].length&&!draft)throw Error("ضيف عنصر واحد على الأقل");
  const s=slug||$("#slug").value.trim().toLowerCase()||auto||(auto="d-"+Date.now().toString(36));
  if(!draft&&(!/^[a-z0-9][a-z0-9-]{1,29}$/.test(s)||s==="core"||!slug&&L.some(x=>x[0]===s)))throw Error("اسم اللينك غلط أو مستخدم");
  delete d.logo;delete d.hero;
  if(menu){d.slug=s;d.theme=$("#theme").value;d.style=$("#style").value;d.live=$("#live").checked;if(!draft&&d.live&&(d.whatsapp.length<11||d.whatsapp.startsWith("201000000")))throw Error("حط رقم واتساب المطعم المؤكد")}
  else{const x=k=>$("#x_"+k).value.trim();UI={...UI,slug:s,short:x("short")||d.name,sub:x("sub")};
   UI.chips=x("chips")?x("chips").split(/[,،]/).map(v=>v.trim()).filter(Boolean):d[key].slice(0,4).map(v=>v.name);
   if(re){const p=num(x("phone2")).replace(/\D/g,"");if(p){d.phone2=p;if(!(UI.calls||[]).some(c=>c.phone==="phone2"))UI.calls=[...(UI.calls||[]),{label:"اتصل بالخط التاني",phone:"phone2"}]}else{delete d.phone2;UI.calls=(UI.calls||[]).filter(c=>c.phone!=="phone2")}if(!slug)UI.badges=d[key].some(v=>v.payment||v.delivery)}
   if(!slug||C.some(([k,,v])=>$("#c_"+k).value!==v)){const[n,n2,gd]=C.map(([k])=>$("#c_"+k).value);UI.vars={...UI.vars,n,n2,gd,g2:gd,bg:mix(n,"#ffffff",.95),t:mix(n,"#000000",.62),h:mix(n,"#ffffff",.13),lt:mix(n,"#ffffff",.94)}}
   const z=$("#design").value;if(z==="0"){UI.css="";delete UI.theme}else if(z){UI.css=THEMES.css(z-1);UI.theme=+z}
   UI.img={...UI.img};(S[key]||[]).forEach(o=>delete UI.img[o.name]);items.forEach(r=>{const n=r.i[0].value.trim();if(n&&r.img)UI.img[n]=r.img})}
  return{d,s};
 }
 const siteJs=d=>`const SITE = ${JSON.stringify(d,null,2)};\n\nconst UI = ${JSON.stringify(UI,null,2)};\n\nconst FAKE = ${JSON.stringify(FAKE,null,2)};\n`;
 const render=()=>{try{const{d,s}=collect(true),j=o=>JSON.stringify(o).replace(/</g,"\\u003c"),root=new URL(".",location.href).href,end="</scr"+"ipt>";
  const data=menu?`<script>window.PREVIEW=${j(d)};${end}`:`<script>${siteJs(d).replace(/</g,"\\u003c")}${end}`;
  const f=document.createElement("iframe");f.srcdoc=`<!doctype html><html lang="ar" dir="rtl"><head><base href="${root+base+s}/"><meta name="viewport" content="width=device-width">${menu?"":'<link rel="stylesheet" href="../core/app.css">'}</head><body>${data}<script src="${root}${menu?"restaurants":t.dir}/core/app.js">${end}<script>window.MEDIA=${j(M)};${end}<script src="${root}shared.js">${end}</body></html>`;
  const box=$("#pvb"),o=box.querySelector("iframe");let y=0;try{y=o.contentWindow.scrollY}catch{}
  f.onload=()=>f.contentWindow.scrollTo(0,y);f.style.cssText="height:100%;width:100%;background:#fff";box.replaceChildren(f)}catch(e){say(e.message)}};
 let timer;const later=()=>{if($("#pv").checked){clearTimeout(timer);timer=setTimeout(()=>$("#pvb")&&render(),800)}};
 P.oninput=P.onchange=later;P.onclick=e=>{if(e.target.tagName==="BUTTON")later()};
 $("#pv").onchange=()=>{const on=$("#pv").checked;$("#pvb").style.display=on?"block":"none";P.style.bottom=on?"45%":"0";if(on)render();else $("#pvb").textContent=""};
 $("#go").onclick=async()=>{try{
  const{d,s}=collect(),dir=base+s+"/",files=[],media=JSON.parse(JSON.stringify(M));
  const up=(v,n)=>{if(!v||!v.startsWith("data:"))return v;const name=`img-${n}-${Date.now().toString(36)}.webp`;files.push({path:dir+name,content:v.split(",")[1],encoding:"base64"});return name};
  media.logo=up(media.logo,"logo");media.hero=up(media.hero,"hero");media.gallery=media.gallery.map((g,i)=>up(g,"g"+i));
  files.push({path:dir+"media.json",content:JSON.stringify(media)});
  if(menu){files.push({path:dir+"data.json",content:JSON.stringify(d)});
   const l=await json(base+"list.json")||[],it={slug:s,name:d.name},i=l.findIndex(x=>x.slug===s);i<0?l.push(it):l[i]=it;files.push({path:base+"list.json",content:JSON.stringify(l)});
   if(!slug)files.push({path:dir+"index.html",content:page(d.name,`<script src="${t.dir==="restaurants"?"..":"../../restaurants"}/core/app.js"></scr`+"ipt>")})}
  else{Object.keys(UI.img).forEach((k,n)=>UI.img[k]=up(UI.img[k],"p"+n));files.push({path:dir+"site.js",content:siteJs(d)});
   if(t.kind==="realestate")files.push({path:dir+"site.json",content:JSON.stringify({SITE:d,UI,FAKE},null,2)});
   if(!slug)files.push({path:dir+"index.html",content:page("نموذج تجريبي - "+d.name,'<link rel="stylesheet" href="../core/app.css"><script src="site.js"></scr'+'ipt><script src="../core/app.js"></scr'+'ipt>')});
   if(t.kind==="education"){let h=await text("education/index.html");const a=`<a href="${s}/">${esc(d.name)}</a>`,re=new RegExp(`<a href="${s}/">[^<]*</a>`);h=re.test(h)?h.replace(re,()=>a):h.replace("</body>",()=>a+"\n</body>");files.push({path:"education/index.html",content:h})}}
  $("#go").disabled=true;say("بنشر...");const j=await call({action:"publish",files});$("#go").disabled=false;
  say(j.ok?"اتنشر ✅ استنى دقيقتين وافتح: "+location.href.split(/[?#]/)[0].replace(/index\.html$/,"")+dir:j.error)}catch(e){say(e.message)}};
}
})();
