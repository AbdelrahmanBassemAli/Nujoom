"use strict";
/* Audience: Kids vs Adults. Chosen through the two audience gates in the
   hangar (gates.js) or the small header pill; stored on the device (nj-aud).
   Adults (default) = the full existing tracks. Kids = the same tracks, same
   quizzes and simulators, but lesson accordions show the kid versions
   (L.kid) where they exist. Switching re-renders through applyLang, exactly
   like a language change: no extra cost on slow phones. */
(function(){
const KEY="nj-aud";
window.audMode=function(){try{return localStorage.getItem(KEY)||"adult"}catch(e){return "adult"}};
window.kidMode=function(){return audMode()==="kid"};
window.kidTier=function(){try{return localStorage.getItem("nj-tier")||"explorer"}catch(e){return "explorer"}};
window.setAudience=function(a){
  try{localStorage.setItem(KEY,a)}catch(e){}
  try{if(a==="kid"&&["mphys","wx","sdata","gnav","satml","ctrlest","orbmech"].includes(curArea))setArea("home")}catch(e){}
  if(typeof applyLang==="function")applyLang();else paint();
};
function paint(){
  try{if(kidMode()&&["mphys","wx","sdata","gnav","satml","ctrlest","orbmech"].includes(curArea))setArea("home")}catch(e){}
  document.body.classList.toggle("kid-on",kidMode());
  const k=document.getElementById("lvlKid"),f=document.getElementById("lvlFull");
  if(!k)return;
  k.classList.toggle("on",kidMode());f.classList.toggle("on",!kidMode());
  k.setAttribute("aria-pressed",String(kidMode()));f.setAttribute("aria-pressed",String(!kidMode()));
  const tb=document.getElementById("tierSw");if(tb){tb.style.display=kidMode()?"flex":"none";const adv=kidTier()==="advanced";tb.querySelector("#tierExp").classList.toggle("on",!adv);tb.querySelector("#tierAdv").classList.toggle("on",adv);tb.querySelector("#tierExp span").textContent=LANG==="ar"?"مستكشف (7–11)":"Explorer (7–11)";tb.querySelector("#tierAdv span").textContent=LANG==="ar"?"متقدم (12+)":"Advanced (12+)"}
  k.querySelector("span").textContent=LANG==="ar"?"أطفال":"Kids";
  f.querySelector("span").textContent=LANG==="ar"?"كبار":"Adults";
}
function mount(){
  const l=document.querySelector("header .lang");
  if(!l||document.getElementById("lvlKid")){paint();return}
  const w=document.createElement("div");w.className="lvl-sw";w.setAttribute("role","group");w.setAttribute("aria-label","Kids or adults");
  const KID_IC='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><circle cx="9" cy="10.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="10.5" r="1.2" fill="currentColor" stroke="none"/><path d="M8.5 14.5c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2"/></svg>';
  const AD_IC='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4L2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9v5"/></svg>';
  w.innerHTML='<button type="button" id="lvlKid">'+KID_IC+' <span></span></button><button type="button" id="lvlFull">'+AD_IC+' <span></span></button>';
  l.after(w);
  const tw=document.createElement("div");tw.className="lvl-sw";tw.id="tierSw";tw.style.display="none";tw.setAttribute("role","group");tw.setAttribute("aria-label","Kids tier");tw.innerHTML='<button type="button" id="tierExp"><span></span></button><button type="button" id="tierAdv"><span></span></button>';w.after(tw);
  document.getElementById("tierExp").addEventListener("click",()=>{try{localStorage.setItem("nj-tier","explorer")}catch(e){}if(typeof applyLang==="function")applyLang();else paint()});
  document.getElementById("tierAdv").addEventListener("click",()=>{try{localStorage.setItem("nj-tier","advanced")}catch(e){}if(typeof applyLang==="function")applyLang();else paint()});
  document.getElementById("lvlKid").addEventListener("click",()=>setAudience("kid"));
  document.getElementById("lvlFull").addEventListener("click",()=>setAudience("adult"));
  paint();
}
if(typeof window.applyLang==="function"){
  const _al=window.applyLang;
  window.applyLang=function(){_al.apply(this,arguments);mount()};
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);
else mount();
})();
