// مشترك لكل الديموهات: عرض فقط + صور النشاط من media.json
(async()=>{
 if(location.hash!=="#keys")document.getElementById("dv")?.remove();
 const m=window.MEDIA||await fetch("media.json",{cache:"no-store"}).then(r=>r.ok?r.json():null).catch(()=>null);
 if(!m)return;
 const box=document.createElement("div");box.id="media";box.style.cssText="max-width:620px;margin:auto;text-align:center";
 const img=(src,css)=>{const i=document.createElement("img");i.src=src;i.alt="";i.style.cssText=css;i.onerror=()=>i.remove();box.append(i)};
 if(m.hero){document.querySelector("img.hero")?.remove();img(m.hero,"width:100%;max-height:260px;object-fit:cover")}
 if(m.logo){document.querySelector("img.logo")?.remove();img(m.logo,"width:90px;height:90px;border-radius:50%;object-fit:cover;margin:8px")}
 (m.gallery||[]).forEach(g=>img(g,"width:calc(50% - 8px);height:140px;object-fit:cover;margin:4px;border-radius:10px"));
 if(box.children.length)document.body.prepend(box);
})();
