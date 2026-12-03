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
window.setAudience=function(a){
  try{localStorage.setItem(KEY,a)}catch(e){}
  if(typeof applyLang==="function")applyLang();else paint();
};
function paint(){
  document.body.classList.toggle("kid-on",kidMode());
  const k=document.getElementById("lvlKid"),f=document.getElementById("lvlFull");
  if(!k)return;
  k.classList.toggle("on",kidMode());f.classList.toggle("on",!kidMode());
  k.setAttribute("aria-pressed",String(kidMode()));f.setAttribute("aria-pressed",String(!kidMode()));
  k.querySelector("span").textContent=LANG==="ar"?"أطفال":"Kids";
  f.querySelector("span").textContent=LANG==="ar"?"كبار":"Adults";
}
function mount(){
  const l=document.querySelector("header .lang");
  if(!l||document.getElementById("lvlKid")){paint();return}
  const w=document.createElement("div");w.className="lvl-sw";w.setAttribute("role","group");w.setAttribute("aria-label","Kids or adults");
  w.innerHTML='<button type="button" id="lvlKid">🧒 <span></span></button><button type="button" id="lvlFull">🎓 <span></span></button>';
  l.after(w);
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
