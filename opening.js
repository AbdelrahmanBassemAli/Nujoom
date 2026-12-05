"use strict";
/* Opening: Najm briefs the crew, you pick Kids or Adults, countdown, liftoff, into the app.
   Lite mode / reduced motion: no countdown, just a quick fade. localStorage only. */
(function(){
const o=document.getElementById("njOpen");if(!o)return;
const PL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5.5" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="10.5" ry="3.6" transform="rotate(-20 12 12)"/></svg>';
const T={
 en:{dock:"Docking with Mission Lab Station...",title:'<span>Missi'+PL+'<span class="os-o">o</span>n Lab</span>',kick:"NUJOOM SPACE ENGINEERS",tag:"Robotics, AI and Space",tag2:"Learn \u2022 Build \u2022 Explore",t1:"Robotics",t2:"AI",t3:"Space",c1:"Robotics",c2:"AI",c3:"Space",start:"Start Your Mission",say:"Mission Control to crew! I'm Najm. Who is flying today?",kid:"Junior Crew",kidS:"Kids: easy lessons, big fun",ad:"Flight Engineers",adS:"Adults: every track in depth",note:"You can switch any time from the top bar.",skip:"Skip",lift:"Liftoff!"},
 ar:{dock:"الإرساء في محطة معمل المهمات...",title:"معمل المهمات",kick:"نجوم لمهندسي الفضاء",tag:"الروبوتات والذكاء الاصطناعي والفضاء",tag2:"تعلّم \u2022 ابنِ \u2022 استكشف",t1:"الروبوتات",t2:"الذكاء",t3:"الفضاء",c1:"روبوت",c2:"ذكاء",c3:"فضاء",start:"ابدأ مهمتك",say:"مركز التحكم إلى الطاقم! أنا نجم. من سيطير اليوم؟",kid:"طاقم الصغار",kidS:"للأطفال: دروس سهلة ومرح كبير",ad:"مهندسو الطيران",adS:"للكبار: كل مسار بعمق",note:"يمكنك التبديل في أي وقت من الشريط العلوي.",skip:"تخطَّ",lift:"انطلقنا!"}};
function lang(){try{return localStorage.getItem("lab-lang")==="ar"?"ar":"en"}catch(e){return "en"}}
function q(s){return o.querySelector(s)}
function paint(){
 const L=lang(),t=T[L];o.setAttribute("dir",L==="ar"?"rtl":"ltr");o.setAttribute("lang",L);
 q(".op-say").textContent=t.say;q(".os-title").innerHTML=t.title;q(".os-kick").textContent=t.kick;q(".os-tag").textContent=t.tag;q(".os-tag2").textContent=t.tag2;q(".os-tiles .t1 b").textContent=t.t1;q(".os-tiles .t2 b").textContent=t.t2;q(".os-tiles .t3 b").textContent=t.t3;q(".os-l1").textContent=t.c1;q(".os-l2").textContent=t.c2;q(".os-l3").textContent=t.c3;q(".os-btn span").textContent=t.start;q(".op-kid b").textContent=t.kid;q(".op-kid span").textContent=t.kidS;
 q(".op-adult b").textContent=t.ad;q(".op-adult span").textContent=t.adS;q(".op-note").textContent=t.note;q(".op-skip").textContent=t.skip;
 o.querySelectorAll(".op-lang button").forEach(b=>b.classList.toggle("on",b.dataset.l===L));
}
const calm=()=>matchMedia("(prefers-reduced-motion: reduce)").matches||document.documentElement.classList.contains("lite");
let aud=null,timers=[],finished=false;
function later(f,ms){timers.push(setTimeout(f,ms))}
function finish(){
 if(finished)return;finished=true;timers.forEach(clearTimeout);
 try{localStorage.setItem("nj-open","1")}catch(e){}
 try{if(typeof window.setAudience==="function")setAudience(aud||"adult");else localStorage.setItem("nj-aud",aud||"adult")}catch(e){}
 o.classList.add("out");
 setTimeout(()=>{document.documentElement.classList.remove("open-on");o.remove()},520);
}
function launch(a){
 if(aud)return;aud=a;
 if(calm()){finish();return}
 const c=q(".op-count"),t=T[lang()];
 o.classList.add("go","shake");
 [3,2,1].forEach((n,i)=>later(()=>{c.className="op-count pop";c.textContent=n;void c.offsetWidth;c.className="op-count pop"},i*800+200));
 later(()=>{o.classList.remove("shake");o.classList.add("lift");c.textContent=t.lift;c.className="op-count word pop"},2800);
 later(()=>{o.classList.add("dock");c.textContent=t.dock;c.className="op-count word pop"},4500);
 later(finish,7000);
}
q(".os-btn").addEventListener("click",e=>{e.stopPropagation();o.classList.add("s2")});
q(".op-kid").addEventListener("click",e=>{e.stopPropagation();launch("kid")});
q(".op-adult").addEventListener("click",e=>{e.stopPropagation();launch("adult")});
q(".op-skip").addEventListener("click",e=>{e.stopPropagation();if(!aud)aud="adult";finish()});
o.addEventListener("click",e=>{if(aud&&!finished&&!e.target.closest(".op-lang"))finish()});
o.querySelectorAll(".op-lang button").forEach(b=>b.addEventListener("click",()=>{
 const real=document.getElementById(b.dataset.l==="ar"?"langAr":"langEn");
 if(real)real.click();else{try{localStorage.setItem("lab-lang",b.dataset.l)}catch(e){}}
 setTimeout(paint,30);
}));
paint();
})();
