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
  h.innerHTML='<div class="gt-intro"><span>'+t("gtTitle")+'</span><span class="gt-hint">'+t("gtHint")+"</span></div>"+audRow+
   '<ul class="gt-doors">'+GATES.map((g,i)=>{
    const[area,c]=g,open=!!st[area];
    return '<li><button type="button" class="gate-door'+(open?" gt-open":"")+'" style="--c:'+c+'" data-g="'+area+'" aria-label="'+t("gtGate")+" "+(i+1)+": "+name(area)+'">'+
     '<span class="gd-frame"><span class="ga">'+icon(area)+'</span><span class="gd-glow"></span><span class="gd-leaf l"></span><span class="gd-leaf r"></span>'+
     '<span class="gd-seal">'+(open?"✓":"🔒")+"<b>"+(open?t("gtEnter"):t("gtOpen"))+'</b></span><span class="gd-lamp"></span></span>'+
     '<span class="gd-id">'+t("gtGate")+" "+String(i+1).padStart(2,"0")+'</span><span class="gd-name">'+name(area)+'</span>'+
     '<span class="gd-state">'+(open?t("gtEnter"):t("gtTap"))+"</span></button></li>"}).join("")+"</ul>"+
   '<button type="button" class="gt-mission" id="njMissionBtn"><i aria-hidden="true">🛰</i><span>'+t("mcEntry")+'</span><b>'+t("mcGo")+"</b></button>";
  const hero=root.querySelector(".hero");hero.after(h);
  $("#njMissionBtn",h).addEventListener("click",()=>{try{window.njMission&&window.njMission()}catch(e){}});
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
