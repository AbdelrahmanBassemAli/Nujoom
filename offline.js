"use strict";
/* Per-track video download for offline use. Videos stay out of the app-shell
   cache (615MB total); each track can be downloaded on demand into its own
   Cache API store (lab-media-<area>), which the service worker keeps across
   version bumps and serves cache-first. */
(function(){
if(typeof document==="undefined")return;
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const t=k=>(typeof STR!=="undefined"&&STR[LANG]&&STR[LANG][k])||k;

if(typeof STR!=="undefined"){
  Object.assign(STR.en,{
    dlTitle:"Offline videos",dlHint:"Download this track's narrated videos so they play without internet.",
    dlBtn:"Download videos",dlCancel:"Cancel",dlRemove:"Remove",
    dlProgress:"Downloading… {n}/{t}",dlDone:"Downloaded ({s}). Videos now play offline.",
    dlSize:"~{s}",dlErr:"Download failed. Check the connection and try again."});
  Object.assign(STR.ar,{
    dlTitle:"فيديوهات أوفلاين",dlHint:"حمّل فيديوهات المسار بالشرح الصوتي لتعمل دون إنترنت.",
    dlBtn:"حمّل الفيديوهات",dlCancel:"إلغاء",dlRemove:"امسح",
    dlProgress:"جارٍ التحميل… {n}/{t}",dlDone:"تم التحميل ({s}). الفيديوهات تعمل الآن دون إنترنت.",
    dlSize:"~{s}",dlErr:"التحميل فشل. تأكد من الإنترنت وحاول مجددًا."});
}

const AREAS=["robotics","space","ai"];
const cacheName=a=>"lab-media-"+a;
const marker=a=>{try{return JSON.parse(localStorage.getItem("lab-dl-"+a))}catch(e){return null}};
const fmt=b=>b>1048576*100?Math.round(b/1048576)+" MB":(b/1048576).toFixed(1)+" MB";
let abort={};

function urlsFor(a){
  const vids=(window.NJVIDEOS||[]).filter(v=>v.area===a);
  const url=window.njVideoMediaUrl||((v,s)=>(window.njMediaUrl||((x)=>x))(s));
  return [...new Set(vids.flatMap(v=>[v.src.en,v.src.ar,...(v.poster?[v.poster.en,v.poster.ar]:[])].map(s=>url(v,s))))];
}

async function totalSize(a){
  let sum=0;
  await Promise.all(urlsFor(a).map(async u=>{
    try{const r=await fetch(u,{method:"HEAD"});const n=+r.headers.get("content-length")||0;sum+=n}catch(e){}
  }));
  return sum;
}

function paint(a){
  const p=$("#dl-"+a);if(!p)return;
  const m=marker(a),btn=$(".dl-go",p),rm=$(".dl-rm",p),st=$(".dl-state",p),bar=$(".dl-bar b",p);
  if(m){
    btn.hidden=true;rm.hidden=false;bar.style.width="100%";
    st.textContent=t("dlDone").replace("{s}",fmt(m.bytes||0));
  }else if(!abort[a]){
    btn.hidden=false;rm.hidden=true;bar.style.width="0%";
    if(btn.dataset.size)st.textContent=t("dlHint")+" ("+t("dlSize").replace("{s}",btn.dataset.size)+")";
    else st.textContent=t("dlHint");
  }
}

async function download(a){
  const p=$("#dl-"+a);if(!p)return;
  const btn=$(".dl-go",p),st=$(".dl-state",p),bar=$(".dl-bar b",p);
  const urls=urlsFor(a);if(!urls.length)return;
  abort[a]=true;btn.hidden=true;
  let done=0,bytes=0,failed=false;
  try{
    const cache=await caches.open(cacheName(a));
    for(const u of urls){
      if(!abort[a])throw new Error("cancel");
      const r=await fetch(u);
      if(!r.ok)throw new Error("http "+r.status);
      bytes+=+r.headers.get("content-length")||0;
      await cache.put(u.split("?")[0],r); /* key without ?v= so the service worker finds it */
      done++;
      bar.style.width=Math.round(done/urls.length*100)+"%";
      st.textContent=t("dlProgress").replace("{n}",done).replace("{t}",urls.length);
    }
    localStorage.setItem("lab-dl-"+a,JSON.stringify({bytes,files:done,date:Date.now()}));
  }catch(err){
    if(err.message!=="cancel"){failed=true;try{console.warn("offline download failed:",err&&err.message,done+"/"+urls.length)}catch(x){}}
  }
  abort[a]=null;paint(a);
  if(failed)st.textContent=t("dlErr"); /* paint() resets the text, so show the error after it */
}

async function remove(a){
  abort[a]=false; /* cancels an in-flight download at the next file */
  try{await caches.delete(cacheName(a))}catch(e){}
  localStorage.removeItem("lab-dl-"+a);
  abort[a]=null;paint(a);
}

function mount(){
  AREAS.forEach(a=>{
    const area=$("#area-"+a);if(!area||$("#dl-"+a))return;
    const vids=(window.NJVIDEOS||[]).filter(v=>v.area===a);
    if(!vids.length)return;
    const sec=document.createElement("section");
    sec.className="panel dl-panel";sec.id="dl-"+a;
    sec.innerHTML='<h2>📥 '+t("dlTitle")+'</h2>'+
      '<p class="hint dl-state"></p>'+
      '<div class="dl-bar"><b></b></div>'+
      '<div class="cert-row"><button type="button" class="primary dl-go">📥 '+t("dlBtn")+'</button>'+
      '<button type="button" class="primary dl-rm" hidden>'+t("dlRemove")+'</button></div>';
    const cert=$("#cert-"+a,area);
    area.insertBefore(sec,cert||null);
    $(".dl-go",sec).addEventListener("click",()=>download(a));
    $(".dl-rm",sec).addEventListener("click",()=>remove(a));
    paint(a);
    /* fill in the real size once, lazily */
    setTimeout(async()=>{
      if(marker(a))return;
      const b=await totalSize(a);
      if(b>0){const btn2=$(".dl-go",sec);btn2.dataset.size=fmt(b);paint(a)}
    },1500);
  });
}

document.addEventListener("DOMContentLoaded",()=>{
  /* videos.js mounts via EXT_RENDER/boot; wait until NJVIDEOS is ready */
  const try0=Date.now();
  const tick=()=>{
    if(window.NJVIDEOS&&$("#area-robotics")){mount();return}
    if(Date.now()-try0<8000)setTimeout(tick,250);
  };
  tick();
});
new MutationObserver(()=>{
  $$(".dl-panel").forEach(p=>{
    $("h2",p).textContent="📥 "+t("dlTitle");
    $(".dl-go",p).textContent="📥 "+t("dlBtn");
    $(".dl-rm",p).textContent=t("dlRemove");
  });
  AREAS.forEach(paint);
}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
