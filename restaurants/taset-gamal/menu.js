// أقسام المنيو فوق، والعداد بيظهر بس للصنف اللي اتطلب
(()=>{
const mark=()=>document.querySelectorAll('main.d .it').forEach(i=>{const q=i.querySelector('[id^="q"]');i.classList.toggle('on',!!q&&q.textContent.trim()!=='0'&&q.textContent.trim()!=='٠')});
document.addEventListener('click',()=>setTimeout(mark));
let tries=0;
const t=setInterval(()=>{
  const secs=[...document.querySelectorAll('main.d .sec')];
  if(!secs.length){if(++tries>50)clearInterval(t);return}
  clearInterval(t);
  const nav=document.createElement('nav');nav.className='cats';
  secs.forEach(s=>{const b=document.createElement('button');b.type='button';b.textContent=s.querySelector('h2').textContent;b.onclick=()=>s.scrollIntoView({behavior:'smooth'});nav.append(b)});
  secs[0].before(nav);mark();
},300);
})();
