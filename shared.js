// مشترك لكل الديموهات: عرض فقط + صور النشاط من media.json
(async()=>{
 if(location.hash!=="#keys")document.getElementById("dv")?.remove();
 const m=window.MEDIA||await fetch("media.json",{cache:"no-store"}).then(r=>r.ok?r.json():null).catch(()=>null);
 if(!m)return;
 const box=document.createElement("div");box.id="media";box.style.cssText="max-width:620px;margin:auto;text-align:center";
 const img=(src,css)=>{const i=document.createElement("img");i.src=src;i.alt="";i.style.cssText=css;i.onerror=()=>i.remove();box.append(i)};
 if(m.hero){document.querySelector("img.hero")?.remove();img(m.hero,"width:100%;max-height:260px;object-fit:cover")}
 if(m.logo){document.querySelector("img.logo")?.remove();img(m.logo,"width:90px;height:90px;border-radius:50%;object-fit:cover;margin:8px")}
 const slots=["top","banner","end"].filter(k=>m[k]).map(k=>{img(m[k],"display:block;width:100%;aspect-ratio:"+(k==="banner"?"21/9":"16/9")+";object-fit:cover;margin:14px 0");const i=box.lastChild;i.dataset.slot=k;return i});
 (m.gallery||[]).forEach(g=>img(g,"width:calc(50% - 8px);height:140px;object-fit:cover;margin:4px;border-radius:10px"));
 if(box.children.length)document.body.prepend(box);
 if(slots.length)placeSlots(slots);
})();
// أماكن الصور الإضافية: بتستنى الصفحة (والتصميم) تخلص ترتيب وبعدين تنقل كل صورة لمكانها
function placeSlots(imgs){
 const go=()=>{
  const lib=document.getElementById("lib"),ask=document.getElementById("ask")?.closest(".box"),main=document.querySelector("body>main");
  const hero=document.querySelector("body>section.hero");
  if(!lib&&!ask){ // الشكل العادي (سنتر من غير تصميم، والعقارات)
   if(!hero||!main||(typeof SITE!=="undefined"&&SITE.design))return false;
   for(const i of imgs){const k=i.dataset.slot,a=[...main.children].filter(e=>e.tagName!=="IMG");i.style.borderRadius="14px";
    if(k==="top")main.prepend(i);else if(k==="banner"&&a.length>1)a[Math.floor((a.length-1)/2)].after(i);else main.append(i)}
   return true}
  const n=+((lib||main).className.match(/(?:sk|d)(\d+)/)||[])[1]||0;
  for(const i of imgs){
   const k=i.dataset.slot;
   i.style.borderRadius=["14px","24px","4px"][n%3];
   if(k==="banner")i.style.aspectRatio=["21/9","2/1","5/2"][n%3];
   if(k==="top"){const h=lib?lib.querySelector(".skh")||lib.querySelector("h1"):main.querySelector("h1")?.closest(".c");if(h)h.after(i);continue}
   if(k==="banner"){
    const all=[...(lib?lib.children:main.querySelectorAll(".sec"))].filter(e=>e.tagName!=="IMG"&&!e.matches(".skh,h1")&&(!lib||!lib.querySelector(".skh")||lib.querySelector(".skh").compareDocumentPosition(e)&4)&&e.offsetHeight&&getComputedStyle(e).position!=="fixed");
    const at=all.length>1?all[Math.min(all.length-2,(n%2)+Math.floor((all.length-1)/3))]:null;
    if(at){at.after(i);continue}
   }
   (lib||main).append(i);
  }
  return true};
 let t,ob=new MutationObserver(()=>{clearTimeout(t);t=setTimeout(run,500)});
 const run=()=>{if(go())ob.disconnect()};
 ob.observe(document.body,{childList:true,subtree:true});t=setTimeout(run,1200);setTimeout(()=>ob.disconnect(),15000);
}
