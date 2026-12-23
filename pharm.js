// محرر ديموهات الصيدليات في الترس (من غير أسعار). أي خانة مش في الفورم بتتحفظ زي ما هي.
window.pharmUI=async({t,slug,L,view,say,call,pic,esc,fresh,json,back,P,$,page})=>{
 const base=t.dir+"/",dir=slug&&base+slug+"/";
 const S=slug?JSON.parse(await fresh(dir+"data.json")):{sections:[],services:[],branches:[]};
 const M=slug?JSON.parse(await fresh(dir+"media.json").catch(()=>"{}")):{};M.gallery=M.gallery||[];
 const inp=(k,n,v=S[k])=>`<label>${n}<input id="p_${k}" value="${esc(v||"")}"></label>`;
 const area=(k,n,v,ph="")=>`<label>${n}<textarea id="p_${k}" rows="5" placeholder="${ph}">${esc(v)}</textarea></label>`;
 const rows=(l,keys)=>(l||[]).map(o=>keys.map(k=>o[k]||"").join(" | ").replace(/( \| )*$/,"")).join("\n");
 const box=(n,h,o)=>`<details${o?" open":""}><summary>${n}</summary>${h}</details>`;
 view(`<button id="back">رجوع</button><h3>${esc(slug?S.name:"صيدلية جديدة")}</h3>
 ${box("📝 البيانات",(slug?"":'<label>اسم اللينك بالإنجليزي (اختياري)<input id="slug" dir="ltr"></label>')+inp("name","الاسم")+inp("short","الوصف القصير تحت الاسم")+inp("tagline","جملة الواجهة")+area("about","النبذة",S.about||"")+inp("phone","التليفون / الخط الساخن")+inp("whatsapp","الواتساب")+`<label><input type="checkbox" id="p_live"${S.live?" checked":""}> موقع رسمي (زرار الواتساب يشتغل)</label>`+inp("hours","المواعيد")+inp("address","العنوان")+inp("delivery","التوصيل"),1)}
 ${box("📋 المحتوى",area("services","الخدمات (سطر لكل خدمة)",rows(S.services,["name","note"]),"توصيل للبيت | اطلب على التليفون")+area("branches","الفروع (سطر لكل فرع)",rows(S.branches,["name","address","hours"]),"اسم الفرع | العنوان | المواعيد")+'<h4>الأقسام</h4><div id="secs"></div><button type="button" id="addsec">➕ قسم</button>')}
 ${box("✨ إضافات",inp("chips","شرائح الواجهة (مفصولة بفاصلة)",(S.chips||[]).join("، "))+inp("aboutTitle","عنوان «ليه إحنا»")+area("why","أسباب «ليه إحنا» (سطر لكل سبب)",(S.why||[]).join("\n"))+inp("app","لينك التطبيق")+inp("appName","اسم التطبيق")+inp("fb","لينك فيسبوك"))}
 ${box("🖼 الصور",'<label>اللوجو<input type="file" id="logo" accept="image/*"></label><label>الصورة الرئيسية<input type="file" id="hero" accept="image/*"></label><label>صور الصيدلية<input type="file" id="gal" accept="image/*" multiple></label><div id="imgs"></div>')}
 <button id="go">احفظ وانشر</button>${slug&&slug!=="islam-fathy"?'<button id="del" style="color:#b3261e">🗑 احذف (ينقله للأرشيف ٣٠ يوم)</button>':""}`);
 let dirty=false,busy=0;
 P.oninput=P.onchange=()=>{dirty=true};
 $("#back").onclick=()=>{if(dirty){dirty=false;return say("فيه تعديلات ماتنشرتش. دوس رجوع تاني للخروج من غير حفظ")}back()};
 if($("#del"))$("#del").onclick=async()=>{const b=$("#del");if(!b.dataset.s){b.dataset.s=1;b.textContent="دوس تاني لتأكيد حذف "+S.name;return}
  b.disabled=true;say("بحذف...");const j=await call({action:"archive",dir:t.dir,slug,name:S.name});if(j.ok){b.remove();$("#go").remove();dirty=false;say("اتنقل للأرشيف ✅")}else{b.disabled=false;say(j.error)}};
 const secs=[],addSec=(o={})=>{const f=document.createElement("fieldset");
  f.innerHTML=`<label>اسم القسم<input value="${esc(o.name||"")}"></label><label>وصف القسم<input value="${esc(o.tagline||"")}"></label><label>محتويات القسم (سطر لكل واحد)<textarea rows="5" placeholder="الاسم | ملاحظة">${esc(rows(o.items,["name","note"]))}</textarea></label><button type="button">امسح القسم</button>`;
  const r={o,f,i:f.querySelectorAll("input"),a:f.querySelector("textarea")},del=f.querySelector("button");
  del.onclick=()=>{if(!del.dataset.s){del.dataset.s=1;del.textContent="دوس تاني للتأكيد";return}f.remove();secs.splice(secs.indexOf(r),1);dirty=true};
  secs.push(r);$("#secs").append(f)};
 (S.sections||[]).forEach(addSec);$("#addsec").onclick=()=>{addSec();dirty=true};
 const thumbs=()=>{const b=$("#imgs");b.textContent="";
  [["logo",M.logo],["hero",M.hero],...M.gallery.map((g,i)=>[i,g])].forEach(([k,v])=>{if(!v)return;const w=document.createElement("span"),im=document.createElement("img"),x=document.createElement("button");
   w.style.cssText="display:inline-block;margin:4px;text-align:center";im.src=v.startsWith("data:")?v:dir+v;im.style.cssText="display:block;width:80px;height:80px;object-fit:cover";x.type="button";x.textContent="✕";
   x.onclick=()=>{typeof k==="number"?M.gallery.splice(k,1):M[k]="";dirty=true;thumbs()};w.append(im,x);b.append(w)})};
 thumbs();
 const pick=(id,fn)=>$("#"+id).onchange=async e=>{busy++;try{for(const f of e.target.files)await fn(f);thumbs()}catch{say("الصورة دي مافتحتش")}finally{busy--;e.target.value=""}};
 pick("logo",async f=>M.logo=await pic(f,400));pick("hero",async f=>M.hero=await pic(f,1600));pick("gal",async f=>M.gallery.push(await pic(f,900)));
 const val=k=>$("#p_"+k).value.trim(),lines=k=>val(k).split("\n").map(x=>x.trim()).filter(Boolean);
 const num=s=>s.replace(/[٠-٩]/g,c=>"٠١٢٣٤٥٦٧٨٩".indexOf(c)).replace(/\D/g,"");
 // بنرجّع الخانات اللي مش ظاهرة (زي الأيقونة) بالاسم
 const parse=(ls,keys,old)=>ls.map(l=>{const v=l.split("|").map(x=>x.trim()),o={...(old||[]).find(x=>x.name===v[0])};keys.forEach((k,i)=>{v[i]?o[k]=v[i]:delete o[k]});return o}).filter(o=>o.name);
 $("#go").onclick=async()=>{try{
  if(busy)throw Error("استنى الصور تخلص تحميل");
  const d={...S};["name","short","tagline","about","hours","address","delivery","aboutTitle","app","appName","fb"].forEach(k=>{const v=val(k);v?d[k]=v:delete d[k]});
  if(!d.name)throw Error("اكتب الاسم");
  d.phone=num(val("phone"));let w=num(val("whatsapp"));if(/^01\d{9}$/.test(w))w="2"+w;d.whatsapp=w;d.live=$("#p_live").checked;
  if(d.live&&w.length<11)throw Error("حط رقم واتساب الصيدلية المؤكد");
  d.chips=val("chips").split(/[,،]/).map(x=>x.trim()).filter(Boolean);
  const why=lines("why");why.length?d.why=why:delete d.why;
  d.services=parse(lines("services"),["name","note"],S.services);
  d.branches=parse(lines("branches"),["name","address","hours"],S.branches);
  d.sections=secs.filter(r=>r.i[0].value.trim()).map(r=>{const o={...r.o,name:r.i[0].value.trim(),items:parse(r.a.value.split("\n").map(x=>x.trim()).filter(Boolean),["name","note"],r.o.items)},g=r.i[1].value.trim();g?o.tagline=g:delete o.tagline;return o});
  const s=slug||$("#slug").value.trim().toLowerCase()||"ph-"+Date.now().toString(36);
  const list=JSON.parse(await fresh(base+"list.json")),i=list.findIndex(x=>x.slug===s);
  if(!/^[a-z0-9][a-z0-9-]{1,29}$/.test(s)||s==="core"||!slug&&i>=0)throw Error("اسم اللينك غلط أو مستخدم");
  const out=base+s+"/",files=[],media=JSON.parse(JSON.stringify(M));
  const up=(v,n)=>{if(!v||!v.startsWith("data:"))return v;const name=`img-${n}-${Date.now().toString(36)}.webp`;files.push({path:out+name,content:v.split(",")[1],encoding:"base64"});return name};
  media.logo=up(media.logo,"logo");media.hero=up(media.hero,"hero");media.gallery=media.gallery.map((g,n)=>up(g,"g"+n));
  i<0?list.push({slug:s,name:d.name}):list[i]={slug:s,name:d.name};
  files.push({path:out+"data.json",content:JSON.stringify(d,null,1)},{path:out+"media.json",content:JSON.stringify(media)},{path:base+"list.json",content:JSON.stringify(list)});
  if(!slug)files.push({path:out+"site.js",content:await fresh(base+"islam-fathy/site.js")},{path:out+"index.html",content:page(d.name,'<script src="site.js"></scr'+'ipt>')});
  $("#go").disabled=true;say("بنشر...");const j=await call({action:"publish",files});$("#go").disabled=false;
  if(!j.ok)return say(j.error);dirty=false;say("اتنشر ✅ استنى دقيقتين وافتح: ");
  const a=document.createElement("a");a.href=new URL(out,location.href).href;a.target="_blank";a.textContent=a.href;a.style.cssText="direction:ltr;word-break:break-all";$("#m").append(a);
  // الديمو الجديد يتعدّل على نفسه لو اتنشر تاني
  if(!slug)$("#go").remove();
 }catch(e){$("#go").disabled=false;say(e.message)}};
};
