// مساعد صوتي للمنيو (تجربة)
(()=>{
const SLUG=document.currentScript.dataset.slug;
const FN='https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/live-token';
let ws,ctx,stream,node,talking=false,on=false,playAt=0,playing=[],run=0,timers=[];
const b=document.createElement('button');
b.style.cssText='position:fixed;left:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:9999;padding:9px 13px;border:0;border-radius:30px;background:#0a7;color:#fff;font:600 13px system-ui;box-shadow:0 4px 14px #0006';
const IDLE='🎙️ اسأل بالصوت',FLOAT=b.style.cssText;b.type='button';b.id='vbtn';
let label=IDLE,inline=false;
// في شاشة المحادثة المايك بيبقى جوه شريط الكتابة، والحالة بتتكتب في الخانة
function paint(){
  const box=inline&&document.querySelector('.inp input');
  b.textContent=!inline?label:on?'⏹️':'🎙️';
  b.setAttribute('aria-label',label);
  if(box)box.placeholder=label===IDLE?'اكتب سؤالك…':label;
}
function place(){
  const bar=location.hash==='#ask'&&document.querySelector('.inp');
  inline=!!bar;
  const bg=b.style.background;
  if(bar){if(b.parentNode!==bar)bar.prepend(b);b.style.cssText='flex:none;font-size:1.3rem;padding:10px 14px;border:0;border-radius:999px;color:#fff'}
  else{if(b.parentNode!==document.body)document.body.append(b);b.style.cssText=FLOAT}
  b.style.background=bg||'#0a7';paint();
}
const say=t=>{label=t;paint()};
place();addEventListener('hashchange',place);
// صفحة المحادثة بتتبني بعد تحميل الملف
const wait=setInterval(()=>{if(document.querySelector('.inp')){clearInterval(wait);place()}},300);
setTimeout(()=>clearInterval(wait),15000);
const send=o=>ws&&ws.readyState===1&&ws.send(JSON.stringify(o));
function stopAudio(){playing.forEach(s=>{try{s.stop()}catch(e){}});playing=[];playAt=0}
function play(b64){
  const bin=atob(b64),n=bin.length>>1,buf=ctx.createBuffer(1,n,24000),d=buf.getChannelData(0);
  for(let i=0;i<n;i++){let v=bin.charCodeAt(2*i)|bin.charCodeAt(2*i+1)<<8;d[i]=(v>32767?v-65536:v)/32768}
  const s=ctx.createBufferSource();s.buffer=buf;s.connect(ctx.destination);
  
  playAt=Math.max(playAt,ctx.currentTime);s.start(playAt);playAt+=buf.duration;playing.push(s);
}

function chunk(input){
  const r=ctx.sampleRate/16000,n=Math.floor(input.length/r);
  let out='';
  const busy=ctx.currentTime<playAt+0.3, mute=busy&&true;
  for(let i=0;i<n;i++){
    const a=Math.floor(i*r),z=Math.floor((i+1)*r);let sum=0;
    for(let j=a;j<z;j++)sum+=input[j];
    const s=mute?0:Math.max(-1,Math.min(1,sum/(z-a||1)));
    const v=s*32767|0;
    out+=String.fromCharCode(v&255,v>>8&255);
  }
  send({realtimeInput:{audio:{data:btoa(out),mimeType:'audio/pcm;rate=16000'}}});
}

// تحذير ظاهر فوق الشاشة مع نغمة قصيرة
function warn(text){
  document.getElementById('vwarn')?.remove();
  const w=document.createElement('div');w.id='vwarn';w.setAttribute('role','alert');w.textContent='⏳ '+text;
  w.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:calc(64px + env(safe-area-inset-top,0px));z-index:10000;background:#ffe9a8;color:#222;padding:10px 16px;border-radius:12px;font:700 14px system-ui;white-space:nowrap';
  document.body.append(w);setTimeout(()=>w.remove(),6000);
  if(ctx){const o=ctx.createOscillator(),g=ctx.createGain();g.gain.value=0.15;o.frequency.value=880;o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+0.25)}
}
function stop(msg){
  run++;on=false;talking=false;timers.forEach(clearTimeout);timers=[];document.getElementById('vwarn')?.remove();stopAudio();
  if(node){node.disconnect();node=null}
  if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}
  if(ws){ws.onclose=null;ws.close();ws=null}
  b.style.background='#0a7';say(msg||IDLE);
}
b.onclick=async()=>{
  if(on)return stop();
  on=true;const me=++run;say('بيتصل...');b.style.background='#c33';
  try{
    ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume();
    const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});
    if(me!==run)return s.getTracks().forEach(t=>t.stop());
    stream=s;
    const r=await fetch(FN,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug:SLUG})});
    const j=await r.json();
    if(me!==run)return;
    if(!j.token)return stop('مش متاح ('+(j.error||r.status)+')');
    ws=new WebSocket('wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token='+encodeURIComponent(j.token));
    ws.onopen=()=>send({setup:{model:'models/gemini-4-live'}});
    ws.onclose=e=>stop('اتقفل ('+e.code+')');
    ws.onmessage=async e=>{
      const m=JSON.parse(typeof e.data==='string'?e.data:await e.data.text());
      if(me!==run)return;
      if(m.setupComplete){
        const src=ctx.createMediaStreamSource(stream);node=ctx.createScriptProcessor(2048,1,1);
        node.onaudioprocess=ev=>talking&&chunk(ev.inputBuffer.getChannelData(0));
        talking=true;src.connect(node);node.connect(ctx.destination);
        say('⏹️ سامعك.. اتكلم');timers=[setTimeout(()=>warn('فاضل دقيقتين على نهاية المكالمة'),180000),setTimeout(()=>warn('فاضل دقيقة واحدة'),240000),setTimeout(()=>{stop();warn('المكالمة خلصت (5 دقايق)')},300000)];
      }
      const c=m.serverContent;if(!c)return;
      if(c.interrupted)stopAudio();
      for(const p of c.modelTurn?.parts||[])if(p.inlineData)play(p.inlineData.data);
    };
  }catch(e){stop('المايك أو النت مش شغال')}
};
})();
