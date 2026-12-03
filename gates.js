"use strict";
/* Mission Lab GATES: every track is a hangar gate on the home page. Tapping a
   closed gate plays the unlock animation (seal pops, doors part) and opens a
   full-screen door reveal into the track; opened gates stay open (localStorage
   nj-gates). Design follows the portfolio project gates. Additive: renders into
   #homeRoot via EXT_RENDER, touches nothing else. No network, no data leaves
   the device. Reduced-motion / lite phones: no theatrics, instant navigation. */
(function(){
const KEY="nj-gates";
const GATES=[["robotics","#5ef0b8"],["space","#56e4ff"],["ai","#ac8bff"],["cubesat","#ffd479"],["rover","#ff9d5c"],["books","#ff6e9c"]];
const SAT='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 12H4M4 9v6M15 12h5M20 9v6M12 9V5M12 5l2-2M12 15v4M12 19l-2 2"/></svg>';
Object.assign(STR.en,{gtTitle:"MISSION GATES",gtHint:"Tap a gate to open it",gtOpen:"OPEN",gtEnter:"ENTER",gtTap:"TAP TO OPEN",gtGate:"GATE",gtOpening:"OPENING"});
Object.assign(STR.ar,{gtTitle:"بوابات المهمة",gtHint:"اضغط على بوابة لفتحها",gtOpen:"افتح",gtEnter:"ادخل",gtTap:"اضغط للفتح",gtGate:"بوابة",gtOpening:"تُفتَح"});
Object.assign(STR.en,{mcEntry:"Najm's Mission: build and launch your own satellite",mcGo:"START"});
Object.assign(STR.ar,{mcEntry:"مهمة نجم: ابنِ قمرك الصناعي وأطلقه",mcGo:"ابدأ"});
Object.assign(STR.en,{audKidT:"KIDS GATE",audKid:"Play with Najm",audKidS:"Easy lessons, big fun",audAdT:"ADULTS GATE",audAd:"Full Mission Lab",audAdS:"Every track in depth, with references"});
Object.assign(STR.ar,{audKidT:"بوابة الأطفال",audKid:"العب مع نجم",audAdT:"بوابة الكبار",audAd:"المعمل كاملًا",audKidS:"دروس سهلة ومرح كبير",audAdS:"كل مسار بعمق ومع المراجع"});
Object.assign(STR.en,{mapTitle:"Najm's Journey",mapStars:"stars",mapStart:"Start here!"});
Object.assign(STR.ar,{mapTitle:"رحلة نجم",mapStars:"نجوم",mapStart:"ابدأ من هنا!"});
const STOPS=[["robotics","🤖",13,82],["space","🪐",33,57],["ai","🧠",51,73],["cubesat","🛰",66,40],["rover","🚙",82,62],["books","📚",88,18]];
function stopDone(a){
  const ds=new Set(store.get("lab-done",[]));
  let ls=$$("#area-"+a+" .lesson");
  if(!ls.length)return store.get(KEY,{})[a]?"done":"";
  const kid=typeof window.kidMode==="function"&&kidMode();
  if(kid)ls=ls.filter(l=>!(l.dataset.level==="a"&&!l.classList.contains("kid")));
  if(!ls.length)return store.get(KEY,{})[a]?"done":"";
  const n=ls.filter(l=>{const k=$(".l-done",l);return k&&ds.has(k.dataset.k)}).length;
  return n>=ls.length?"done":(store.get(KEY,{})[a]?"visited":"");
}
function mapHTML(){
  const states=STOPS.map(g=>stopDone(g[0]));
  const nDone=states.filter(s=>s==="done").length;
  const next=states.findIndex(s=>s!=="done");
  const njm=next<0?STOPS[STOPS.length-1]:STOPS[next];
  return '<div class="gt-map"><div class="gt-map-head"><span>🗺 '+t("mapTitle")+'</span><b>⭐ '+nDone+"/"+STOPS.length+" "+t("mapStars")+"</b></div>"+
   '<div class="gt-map-stage"><svg viewBox="0 0 920 520" aria-hidden="true">'+
   '<defs><linearGradient id="mgsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070d24"/><stop offset="1" stop-color="#111c46"/></linearGradient></defs>'+
   '<rect width="920" height="520" fill="url(#mgsky)" rx="18"/>'+
   [[70,60,2],[180,120,1.6],[260,50,2.2],[420,90,1.5],[560,60,2],[700,110,1.6],[860,60,2.2],[120,220,1.5],[520,180,1.8],[880,300,1.6],[60,340,1.8],[300,470,1.6]].map((s,i)=>'<circle class="mg-tw" style="animation-delay:'+(i*.4)+'s" cx="'+s[0]+'" cy="'+s[1]+'" r="'+s[2]+'" fill="#cfe0ff"/>').join("")+
   '<path d="M120,427 C200,380 240,330 304,296 S420,340 469,380 S560,260 607,208 S700,300 754,322 S800,150 810,94" fill="none" stroke="#ffd479" stroke-width="3" stroke-dasharray="2 14" stroke-linecap="round" opacity=".8"/>'+
   '<circle cx="304" cy="296" r="30" fill="#1c4d8f"/><circle cx="296" cy="288" r="9" fill="#3f9e5f"/><circle cx="312" cy="302" r="6" fill="#3f9e5f"/>'+
   '<circle cx="754" cy="322" r="24" fill="#a4552f"/><circle cx="748" cy="316" r="5" fill="#7c3f27"/>'+
   '<ellipse cx="469" cy="380" rx="26" ry="9" fill="none" stroke="#ac8bff" stroke-width="2" transform="rotate(-20 469 380)"/><circle cx="469" cy="380" r="13" fill="#2c1e5e"/>'+
   '</svg>'+
   STOPS.map((g,i)=>{const[area,emo,x,y]=g,st=states[i];
    return '<button type="button" class="map-stop '+st+(i===next?" next":"")+'" style="left:'+x+'%;top:'+y+'%;--c:'+(GATES.find(z=>z[0]===area)||["","#ffd479"])[1]+'" data-g="'+area+'" aria-label="'+name(area)+'">'+
     '<i aria-hidden="true">'+emo+'</i><span>'+name(area)+'</span>'+(st==="done"?'<b class="map-star" aria-hidden="true">⭐</b>':st==="visited"?'<b class="map-dot" aria-hidden="true"></b>':"")+'</button>'}).join("")+
   '<span class="map-najm-w'+(njm[3]<40?' flip':'')+'" style="left:'+njm[2]+'%;top:'+njm[3]+'%"><img class="map-najm" src="assets/najm-mascot.svg" alt="">'+
   (next>=0?'<span class="map-hint">'+t("mapStart")+"</span>":"")+"</span></div></div>";
}
const RM=matchMedia("(prefers-reduced-motion: reduce)");
const name=a=>a==="books"?t("navBooks"):t("area"+a[0].toUpperCase()+a.slice(1));
const icon=a=>a==="cubesat"?SAT:ic(a);
const state=()=>store.get(KEY,{});
function reveal(area,color){
  if(RM.matches)return;
  const r=document.createElement("div");r.className="gt-reveal";r.style.setProperty("--c",color);r.setAttribute("aria-hidden","true");
  r.innerHTML='<span class="gt-door l"></span><span class="gt-door r"></span><span class="gt-mid">'+icon(area)+"<b>"+name(area).toUpperCase()+"</b><span>"+t("gtGate")+" "+String(GATES.findIndex(g=>g[0]===area)+1).padStart(2,"0")+"</span></span>";
  document.body.appendChild(r);setTimeout(()=>r.remove(),1500);
}
function openGate(btn,area,color){
  const st=state(),first=!st[area];
  if(first){st[area]=Date.now();store.set(KEY,st);
    try{window.__fun&&__fun.add(3);if(Object.keys(st).length===1)__fun.unlock("rocket")}catch(e){}}
  btn.classList.add("gt-open");
  const go=()=>{setArea(area);window.scrollTo({top:0});reveal(area,color)};
  if(RM.matches||btn.classList.contains("opening")){go();return}
  btn.classList.add("opening");
  const lab=$(".gd-seal b",btn);if(lab)lab.textContent=t("gtOpening");
  setTimeout(go,640);
}
function mount(){
  const root=document.getElementById("homeRoot");if(!root||!root.querySelector(".hero"))return;
  const old=root.querySelector(".gt-hangar");if(old)old.remove();
  const st=state();
  const h=document.createElement("section");h.className="gt-hangar";h.setAttribute("aria-label",t("gtTitle"));
  const aud=(typeof window.audMode==="function")?audMode():"adult";
  const audRow='<div class="gt-aud">'+
   '<button type="button" class="aud-door aud-kid'+(aud==="kid"?" chosen":"")+'" style="--c:#ffd479" data-aud="kid">'+
    '<span class="gd-frame"><span class="ga aud-art"><img src="assets/najm-mascot.svg" alt="" loading="lazy"></span><span class="aud-stars" aria-hidden="true"><i></i><i></i><i></i></span><span class="gd-glow"></span><span class="gd-leaf l"></span><span class="gd-leaf r"></span><span class="gd-lamp"></span></span>'+
    '<span class="gd-id">'+t("audKidT")+'</span><span class="gd-name">'+t("audKid")+'</span><span class="gd-state">'+t("audKidS")+"</span></button>"+
   '<button type="button" class="aud-door aud-adult'+(aud!=="kid"?" chosen":"")+'" style="--c:#56e4ff" data-aud="adult">'+
    '<span class="gd-frame"><span class="ga aud-art aud-blue" aria-hidden="true"></span><span class="aud-scan" aria-hidden="true"></span><span class="gd-glow"></span><span class="gd-leaf l"></span><span class="gd-leaf r"></span><span class="gd-lamp"></span></span>'+
    '<span class="gd-id">'+t("audAdT")+'</span><span class="gd-name">'+t("audAd")+'</span><span class="gd-state">'+t("audAdS")+"</span></button></div>";
  const kid=typeof window.kidMode==="function"&&kidMode();
  h.innerHTML='<div class="gt-intro"><span>'+t("gtTitle")+'</span><span class="gt-hint">'+t("gtHint")+"</span></div>"+audRow+
   (kid?mapHTML():
   '<ul class="gt-doors">'+GATES.map((g,i)=>{
    const[area,c]=g,open=!!st[area];
    return '<li><button type="button" class="gate-door'+(open?" gt-open":"")+'" style="--c:'+c+'" data-g="'+area+'" aria-label="'+t("gtGate")+" "+(i+1)+": "+name(area)+'">'+
     '<span class="gd-frame"><span class="ga">'+icon(area)+'</span><span class="gd-glow"></span><span class="gd-leaf l"></span><span class="gd-leaf r"></span>'+
     '<span class="gd-seal">'+(open?"✓":"🔒")+"<b>"+(open?t("gtEnter"):t("gtOpen"))+'</b></span><span class="gd-lamp"></span></span>'+
     '<span class="gd-id">'+t("gtGate")+" "+String(i+1).padStart(2,"0")+'</span><span class="gd-name">'+name(area)+'</span>'+
     '<span class="gd-state">'+(open?t("gtEnter"):t("gtTap"))+"</span></button></li>"}).join("")+"</ul>")+
   '<button type="button" class="gt-mission" id="njMissionBtn"><i aria-hidden="true">🛰</i><span>'+t("mcEntry")+'</span><b>'+t("mcGo")+"</b></button>";
  const hero=root.querySelector(".hero");hero.after(h);
  $("#njMissionBtn",h).addEventListener("click",()=>{try{window.njMission&&window.njMission()}catch(e){}});
  $$(".map-stop",h).forEach(btn=>btn.addEventListener("click",()=>{
    const st=state();
    if(!st[btn.dataset.g]){st[btn.dataset.g]=Date.now();store.set(KEY,st);try{window.__fun&&__fun.add(3)}catch(e){}}
    setArea(btn.dataset.g);window.scrollTo({top:0});reveal(btn.dataset.g,btn.style.getPropertyValue("--c")||"#ffd479");
  }));
  $$(".aud-door",h).forEach(btn=>btn.addEventListener("click",()=>{try{window.setAudience&&setAudience(btn.dataset.aud)}catch(e){}}));
  $$(".gate-door",h).forEach(btn=>btn.addEventListener("click",()=>{const g=GATES.find(x=>x[0]===btn.dataset.g);openGate(btn,g[0],g[1])}));
}
/* visiting a track any other way (nav, search) also opens its gate; hub
   rebuilds the home DOM on every return, so re-mount the hangar there */
window.addEventListener("areachange",()=>{
  if(typeof curArea==="undefined")return;
  if(curArea==="home"){setTimeout(mount,0);return}
  const st=state();if(st[curArea])return;st[curArea]=Date.now();store.set(KEY,st);
});
try{(window.EXT_RENDER=window.EXT_RENDER||[]).push(mount)}catch(e){}
})();
