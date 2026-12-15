"use strict";
/* Visitor-audit fixes: NOVA grounding + drawer, per-section chips, lesson button. Additive, fails soft. */
(function(){
const D=document,$=(s,r)=>(r||D).querySelector(s),$$=(s,r)=>[...(r||D).querySelectorAll(s)];
const AR=()=>D.documentElement.lang==="ar";
const area=()=>(typeof curArea!=="undefined"?curArea:"home");
const clip=(s,n)=>{s=String(s||"").replace(/\s+/g," ").trim();return s.length>n?s.slice(0,n)+"...":s};

/* ---------- section names ---------- */
const SEC={home:"Home",robotics:"Robotics",space:"Orbits & Space",ai:"AI in Python",cubesat:"CubeSat",rover:"Rovers",rsense:"Remote sensing",astro:"Astronomy",speng:"Space engineering",uae:"UAE in space",mphys:"Math & physics for space",wx:"Space weather & radiation",sdata:"Space data with Python",gnav:"Navigation & GNSS",satml:"Deep Learning for Satellites",ctrlest:"Control & Estimation",orbmech:"Orbital Mechanics",kphys:"Kids: number & force",books:"Library"};

/* ---------- current-lesson text for NOVA ---------- */
function lessonEl(){
  const a=$("#area-"+area());if(!a)return null;
  if(window.__novaLesson&&a.contains(window.__novaLesson))return window.__novaLesson;
  const ps=$$(".vid-panel",a);
  const mid=innerHeight*.4;
  let hit=ps.find(p=>{const r=p.getBoundingClientRect();return r.top<=mid&&r.bottom>=mid});
  if(!hit)hit=ps.find(p=>p.getBoundingClientRect().bottom>0);
  if(hit)return hit;
  return $(".lesson.open",a)||null;
}
function lessonText(el){
  if(!el)return"";
  const t=$("h2,.l-title",el);const title=t?t.textContent.trim():"";
  let body="";
  const vt=$(".vid-text",el);
  if(vt){const c=vt.cloneNode(true);$$(".vid-obj,.vid-chk,h3",c).forEach(x=>x.remove());body=c.textContent}
  else{const b=$(".l-body",el);body=b?b.textContent:el.textContent}
  return {title,body:clip(body,2400)};
}
window.novaCtx=function(){
  try{
    const a=area(),sec=SEC[a]||a,el=lessonEl(),L=lessonText(el);
    let s="\n\nCURRENT PAGE CONTEXT\nThe student is in the section: "+sec+".";
    if(L&&L.body)s+="\nThe lesson on screen is: "+L.title+".\nLESSON TEXT (ground your answer in this; if your memory disagrees with it, trust the lesson text and say what the lesson says):\n"+L.body;
    s+="\nFor numbers (distances, delays, speeds, times) compute from the formula and show the working in one short line; never guess a range. Reference values: light travels 299,792 km/s; a radio signal Earth to Mars takes about 3 minutes at closest approach (about 55 million km), about 11 minutes at 200 million km and about 22 minutes at the farthest (about 400 million km). If the question is not covered by the lesson text, answer from solid general knowledge and say plainly that it goes beyond this lesson.";
    return s;
  }catch(e){return""}
};

/* ---------- per-section suggestion chips ---------- */
const C=(en,ar)=>({en,ar});
const X=window.CHIPSX||(window.CHIPSX={});
const add=(k,en,ar)=>{if(!X[k]||!X[k].en||!X[k].en.length)X[k]=C(en,ar)};
add("cubesat",["What is a CubeSat?","How does a CubeSat get power?","Why 1U, 2U, 3U?","How does it talk to Earth?"],["ما هو الكيوبسات؟","كيف يحصل الكيوبسات على الطاقة؟","لماذا 1U و2U و3U؟","كيف يتواصل مع الأرض؟"]);
add("rover",["Why do rovers use six wheels?","What is rocker-bogie?","How does a rover know where it is?","Why is a Mars rover slow?"],["لماذا للمركبات الجوالة ست عجلات؟","ما هو نظام rocker-bogie ؟","كيف تعرف المركبة الجوالة مكانها؟","لماذا تسير مركبة المريخ ببطء؟"]);
add("rsense",["What is remote sensing?","What is NDVI?","What are the four resolutions?","What is a false-colour image?"],["ما هو الاستشعار عن بعد؟","ما هو NDVI ؟","ما هي الدقات الأربع؟","ما هي الصورة بالألوان الزائفة؟"]);
add("astro",["Why do stars twinkle?","What causes an eclipse?","How are stars born?","Why is the universe expanding?"],["لماذا تتلألأ النجوم؟","ما سبب الكسوف؟","كيف تولد النجوم؟","لماذا يتمدد الكون؟"]);
add("speng",["How does a rocket work?","What is specific impulse?","Why do satellites need thermal control?","What is delta-v?"],["كيف يعمل الصاروخ؟","ما هو الدفع النوعي؟","لماذا تحتاج الأقمار إلى تحكم حراري؟","ما هو دلتا-في؟"]);
add("uae",["What is the Hope Probe?","What did Rashid 1 try to do?","What is KhalifaSat?","Why does the UAE invest in space?"],["ما هو مسبار الأمل؟","ماذا حاول راشد 1 أن يفعل؟","ما هو خليفة سات؟","لماذا تستثمر الإمارات في الفضاء؟"]);
add("mphys",["What is a vector?","Explain Newton's second law","What is orbital speed?","What is Euler's method?"],["ما هو المتجه؟","اشرح قانون نيوتن الثاني","ما هي السرعة المدارية؟","ما هي طريقة أويلر؟"]);
add("wx",["What is a solar flare?","What is a geomagnetic storm?","Why is radiation dangerous in orbit?","What is the Kp index?"],["ما هو التوهج الشمسي؟","ما هي العاصفة المغناطيسية الأرضية؟","لماذا الإشعاع خطير في المدار؟","ما هو مؤشر Kp ؟"]);
add("sdata",["How do I read a CSV with pandas?","What is a GeoTIFF?","What is a TLE?","How do I use the NASA API?"],["كيف أقرأ ملف CSV بـ pandas ؟","ما هو GeoTIFF ؟","ما هو TLE ؟","كيف أستخدم واجهة NASA ؟"]);
add("gnav",["How does GPS find my position?","What is pseudorange?","Why do GNSS clocks matter?","What is a Kalman filter?"],["كيف يحدد GPS موقعي؟","ما هو المدى الزائف؟","لماذا تهم ساعات GNSS ؟","ما هو مرشح كالمان؟"]);
add("kphys",["What is a force?","Why do things fall?","What is weight?","What is a push and a pull?"],["ما هي القوة؟","لماذا تسقط الأشياء؟","ما هو الوزن؟","ما هو الدفع والسحب؟"]);
add("books",["Which book should I start with?","Where can I read about space for free?"],["بأي كتاب أبدأ؟","أين أقرأ عن الفضاء مجانًا؟"]);
const setA=()=>D.body.setAttribute("data-area",area());setA();
window.addEventListener("areachange",()=>{setA();window.__novaLesson=null;try{renderChips2()}catch(e){}});
try{renderChips2()}catch(e){}

/* ---------- NOVA drawer: opens in place, from any section ---------- */
let drawer=null,home=null,lastFocus=null;
function mk(){
  if(drawer)return drawer;
  drawer=D.createElement("div");drawer.id="novaDrawer";drawer.hidden=true;drawer.setAttribute("role","dialog");drawer.setAttribute("aria-modal","false");
  drawer.innerHTML='<button type="button" class="nd-x" aria-label="Close"></button><div class="nd-in"></div>';
  D.body.appendChild(drawer);
  $(".nd-x",drawer).addEventListener("click",closeNova);
  D.addEventListener("keydown",e=>{if(e.key==="Escape"&&!drawer.hidden)closeNova()});
  return drawer;
}
function openNova(prefill){
  const t=$("#teacher");if(!t)return;const d=mk();
  lastFocus=D.activeElement;
  if(!d.contains(t)){home=D.createComment("nova-home");t.parentNode.insertBefore(home,t);$(".nd-in",d).appendChild(t)}
  t.hidden=false;d.hidden=false;D.body.classList.add("nova-open");
  $(".nd-x",d).setAttribute("aria-label",AR()?"إغلاق":"Close");
  try{renderChips2()}catch(e){}
  const inp=$("#chatInput");
  if(typeof prefill==="string"&&prefill){inp.value=prefill}
  setTimeout(()=>{try{inp.focus({preventScroll:true})}catch(e){}},80);
}
function closeNova(){
  if(!drawer||drawer.hidden)return;
  const t=$("#teacher");drawer.hidden=true;D.body.classList.remove("nova-open");
  if(t&&home&&home.parentNode){home.parentNode.insertBefore(t,home);home.remove();home=null}
  if(lastFocus&&lastFocus.focus)try{lastFocus.focus({preventScroll:true})}catch(e){}
}
window.gotoNova=function(){openNova()};
window.openNova=openNova;window.closeNova=closeNova;
const nn=$("#navNova");if(nn)nn.addEventListener("click",e=>{e.stopImmediatePropagation();e.preventDefault();openNova()},true);
window.addEventListener("hashchange",()=>{if(location.hash==="#nova")openNova()});

/* ---------- "Ask NOVA about this lesson" button ---------- */
const BT={en:"Ask NOVA about this lesson",ar:"اسأل نوفا عن هذا الدرس"};
function inject(){
  $$(".vid-panel .vid-nav").forEach(nav=>{
    let b=$(".ask-nova",nav);
    if(!b){
      b=D.createElement("button");b.type="button";b.className="ask-nova";
      b.addEventListener("click",()=>{
        const p=b.closest(".vid-panel");window.__novaLesson=p;
        const h=$("h2",p);const title=h?h.textContent.replace(/^[^:：]*[:：]\s*/,"").trim():"";
        openNova(AR()?("اشرح لي هذا الدرس ببساطة: "+title):("Explain this lesson simply: "+title));
      });
      nav.appendChild(b);
    }
    b.textContent="✦ "+(AR()?BT.ar:BT.en);
  });
}
/* ---------- show lesson text once: the player block keeps it, the accordion becomes a title list ---------- */
const nrm=x=>String(x||"").replace(/\s+/g," ").trim();
const WT={en:"The full text is in the player above.",ar:"النص الكامل في المشغّل بالأعلى."};
const WB={en:"Go to the lesson",ar:"اذهب إلى الدرس"};
function dedupe(){
  $$(".area").forEach(a=>{
    const panels=$$(".vid-panel",a);if(!panels.length)return;
    const texts=panels.map(p=>({p,t:nrm((($(".vid-text",p)||{}).textContent)||"")}));
    $$(".lesson",a).forEach(l=>{
      let pid=l.dataset.vid;
      if(!pid){
        const p1=$(".l-body p",l);if(!p1)return;
        const key=nrm(p1.textContent).slice(0,36);if(key.length<20)return;
        const hit=texts.find(x=>x.t.includes(key));if(!hit)return;
        pid=hit.p.id;l.dataset.vid=pid;l.classList.add("has-vid");
      }
      const body=$(".l-body",l);if(!body)return;
      let n=$(".l-watch",body);
      if(!n){n=D.createElement("div");n.className="l-watch";const sp=D.createElement("span"),bt=D.createElement("button");bt.type="button";n.appendChild(sp);n.appendChild(bt);
        bt.addEventListener("click",e=>{e.stopPropagation();const p=D.getElementById(l.dataset.vid);if(p){const sn=$("#subnav");window.scrollTo({top:p.getBoundingClientRect().top+scrollY-((sn?sn.offsetHeight:0)+16),behavior:"smooth"})}});
        body.insertBefore(n,body.firstChild)}
      $("span",n).textContent=AR()?WT.ar:WT.en;$("button",n).textContent=AR()?WB.ar:WB.en;
    });
  });
}
/* ---------- control bar below the video so native controls never cover the burned-in captions ---------- */
const fmt=x=>{x=Math.max(0,x|0);return(x/60|0)+":"+String(x%60).padStart(2,"0")};
const SVG={play:'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>',pause:'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>',vol:'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/></svg>',mute:'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9zm13 .6L14.6 11 16 12.4 14.6 13.8 16 15.2l1.4-1.4 1.4 1.4 1.4-1.4-1.4-1.4 1.4-1.4-1.4-1.4-1.4 1.4z"/></svg>',fs:'<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M5 5h5v2H7v3H5zm9 0h5v5h-2V7h-3zM5 14h2v3h3v2H5zm12 0h2v5h-5v-2h3z"/></svg>'};
function capBar(v){
  if(v.dataset.cb)return;v.dataset.cb="1";
  v.controls=false;v.removeAttribute("controls");
  const b=D.createElement("div");b.className="vc-bar";
  b.innerHTML='<button type="button" class="vc-pp"></button><span class="vc-t">0:00</span><input type="range" class="vc-seek" min="0" max="1000" value="0" step="1"><span class="vc-d">0:00</span><button type="button" class="vc-mu"></button><button type="button" class="vc-fs"></button>';
  const box=D.createElement("div");box.className="vc-box";v.insertAdjacentElement("beforebegin",box);box.appendChild(v);box.appendChild(b);
  const pp=$(".vc-pp",b),mu=$(".vc-mu",b),fs=$(".vc-fs",b),sk=$(".vc-seek",b),tt=$(".vc-t",b),dd=$(".vc-d",b);
  const L=()=>AR()?{p:"تشغيل",q:"إيقاف مؤقت",m:"كتم",u:"إلغاء الكتم",f:"ملء الشاشة",s:"البحث في الفيديو"}:{p:"Play",q:"Pause",m:"Mute",u:"Unmute",f:"Full screen",s:"Seek"};
  const ui=()=>{const l=L();pp.innerHTML=v.paused?SVG.play:SVG.pause;pp.setAttribute("aria-label",v.paused?l.p:l.q);mu.innerHTML=v.muted||v.volume===0?SVG.mute:SVG.vol;mu.setAttribute("aria-label",v.muted?l.u:l.m);fs.innerHTML=SVG.fs;fs.setAttribute("aria-label",l.f);sk.setAttribute("aria-label",l.s)};
  const tm=()=>{const d=v.duration||0;tt.textContent=fmt(v.currentTime);dd.textContent=fmt(d);if(d&&!sk._drag)sk.value=Math.round(v.currentTime/d*1000)};
  pp.addEventListener("click",()=>{v.paused?v.play():v.pause()});
  v.addEventListener("click",()=>{v.paused?v.play():v.pause()});
  mu.addEventListener("click",()=>{v.muted=!v.muted});
  fs.addEventListener("click",()=>{const f=v.requestFullscreen||v.webkitRequestFullscreen;if(f){v.controls=true;f.call(v)}else if(v.webkitEnterFullscreen){v.webkitEnterFullscreen()}});
  D.addEventListener("fullscreenchange",()=>{if(!D.fullscreenElement&&v.controls)v.controls=false});
  sk.addEventListener("input",()=>{sk._drag=1;if(v.duration)v.currentTime=sk.value/1000*v.duration});
  sk.addEventListener("change",()=>{sk._drag=0});
  ["play","pause","volumechange"].forEach(e=>v.addEventListener(e,ui));
  ["timeupdate","loadedmetadata","durationchange"].forEach(e=>v.addEventListener(e,tm));
  ui();tm();v._cbUi=ui;
}
function capBars(){$$(".vid-wrap video").forEach(capBar);$$(".vid-wrap video").forEach(v=>{if(v._cbUi)v._cbUi()})}

/* ---------- grouped desktop navigation: 5 groups on row 1, the current group's sections on row 2 ---------- */
const GR=[
 {k:"home",en:"Home",ar:"الرئيسية",m:["home"]},
 {k:"rob",en:"Robotics & Engineering",ar:"الروبوتات والهندسة",m:["robotics","rover","cubesat","speng"]},
 {k:"spc",en:"Space & Earth",ar:"الفضاء والأرض",m:["space","astro","rsense","wx","gnav","satml","ctrlest","orbmech","uae"]},
 {k:"aid",en:"AI, Data & Math",ar:"الذكاء والبيانات والرياضيات",m:["ai","sdata","mphys"]},
 {k:"kid",en:"Kids",ar:"الأطفال",m:["kphys"]},
 {k:"lib",en:"Library",ar:"المكتبة",m:["books"]}];
function origBtn(a){return $('.areas button[data-area="'+a+'"]')}
function visible(a){const b=origBtn(a);return b&&getComputedStyle(b).display!=="none"}
let subRow=null;
function navRender(){
  const nav=$(".areas");if(!nav)return;
  nav.classList.add("grouped");
  const cur=area();
  let g=GR.find(x=>x.m.includes(cur))||GR[0];
  nav.querySelectorAll(".ag").forEach(x=>x.remove());
  const before=$("#navNova",nav);
  GR.forEach(x=>{
    const mem=x.m.filter(visible);if(!mem.length)return;
    const b=D.createElement("button");b.type="button";b.className="ag"+(x===g?" on":"");b.dataset.g=x.k;b.setAttribute("role","tab");b.setAttribute("aria-selected",x===g?"true":"false");
    b.textContent=AR()?x.ar:x.en;
    b.addEventListener("click",()=>{const t=x.m.includes(cur)?cur:mem[0];origBtn(t).click()});
    nav.insertBefore(b,before);
  });
  if(!subRow){subRow=D.createElement("div");subRow.className="areas-sub";nav.insertAdjacentElement("afterend",subRow)}
  subRow.innerHTML="";
  const mem=g.m.filter(visible);
  subRow.hidden=mem.length<2;
  mem.forEach(a=>{
    const o=origBtn(a),b=D.createElement("button");b.type="button";b.dataset.area=a;
    const sp=$("span",o);b.textContent=sp?sp.textContent:a;
    if(a===cur)b.className="on";
    b.addEventListener("click",()=>o.click());
    subRow.appendChild(b);
  });
}
window.addEventListener("areachange",()=>setTimeout(navRender,0));
(window.EXT_RENDER=window.EXT_RENDER||[]).push(()=>setTimeout(navRender,60));
new MutationObserver(()=>setTimeout(navRender,0)).observe(D.body,{attributes:true,attributeFilter:["class"]});
setTimeout(navRender,300);setTimeout(navRender,1500);

/* ---------- sample certificate preview in every cert panel ---------- */
const CT={en:{h:"CERTIFICATE OF COMPLETION",p:"This certifies that",n:"Your Name",c:"has completed all {n} lessons of",by:"Mission Lab by Nujoom Space Engineers",d:"Date",s:"SAMPLE",cap:"Sample certificate: this is what you earn when you finish every lesson in this track."},
 ar:{h:"شهادة إتمام",p:"تشهد هذه الوثيقة بأن",n:"اسمك هنا",c:"أتمّ جميع الدروس ({n}) في مسار",by:"معمل المهام من نجوم لمهندسي الفضاء",d:"التاريخ",s:"نموذج",cap:"نموذج شهادة: هذا ما تحصل عليه عند إتمام كل دروس هذا المسار."}};
const esc=x=>String(x).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
function certSample(){
  $$(".cert-panel").forEach(p=>{
    const a=(p.id||"").replace("cert-","");const ar=AR(),T=CT[ar?"ar":"en"];
    const ar2=$("#area-"+a);const n=ar2?$$(".lesson",ar2).length:0;
    const ob=$('.areas button[data-area="'+a+'"] span');const tr=(ob&&ob.textContent.trim())||SEC[a]||a;
    const key=(ar?"a":"e")+n+tr;
    let box=$(".cert-sample",p);
    if(box&&box.dataset.k===key)return;
    if(!box){box=D.createElement("figure");box.className="cert-sample";const h=$("h2",p);h.insertAdjacentElement("afterend",box)}
    box.dataset.k=key;
    const f=ar?"system-ui,Segoe UI,Tahoma,sans-serif":"Georgia,serif";
    const dt=new Date().toLocaleDateString(ar?"ar":"en-GB",{day:"numeric",month:"long",year:"numeric"});
    box.innerHTML='<svg viewBox="0 0 842 595" role="img" aria-label="'+esc(T.cap)+'" xmlns="http://www.w3.org/2000/svg" font-family="'+f+'">'
     +'<rect width="842" height="595" fill="#f5f7ff"/><rect x="30" y="30" width="782" height="535" fill="none" stroke="#16213c" stroke-width="3"/><rect x="38" y="38" width="766" height="519" fill="none" stroke="#9a6b10" stroke-width="1"/>'
     +'<circle cx="421" cy="118" r="34" fill="#0888b8"/><ellipse cx="421" cy="118" rx="52" ry="14" fill="none" stroke="#9a6b10" stroke-width="5" transform="rotate(-18 421 118)"/>'
     +'<text x="421" y="205" text-anchor="middle" font-size="34" font-weight="700" fill="#16213c" letter-spacing="'+(ar?0:3)+'">'+esc(T.h)+'</text>'
     +'<text x="421" y="255" text-anchor="middle" font-size="19" fill="#4d5d85">'+esc(T.p)+'</text>'
     +'<text x="421" y="318" text-anchor="middle" font-size="46" font-weight="700" fill="#9a6b10">'+esc(T.n)+'</text>'
     +'<line x1="241" y1="336" x2="601" y2="336" stroke="#16213c" stroke-width="1"/>'
     +'<text x="421" y="378" text-anchor="middle" font-size="19" fill="#4d5d85">'+esc(T.c.replace("{n}",n))+'</text>'
     +'<text x="421" y="425" text-anchor="middle" font-size="30" font-weight="700" fill="#0888b8">'+esc(tr)+'</text>'
     +'<text x="421" y="498" text-anchor="middle" font-size="15" fill="#16213c">'+esc(T.by)+'</text>'
     +'<text x="421" y="525" text-anchor="middle" font-size="13" fill="#4d5d85">'+esc(T.d)+': '+esc(dt)+'</text>'
     +'<text x="421" y="330" text-anchor="middle" font-size="150" font-weight="700" fill="#16213c" fill-opacity=".06" transform="rotate(-20 421 330)">'+esc(T.s)+'</text></svg>'
     +'<figcaption>'+esc(T.cap)+'</figcaption>';
  });
}

let tm=0;new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(()=>{inject();dedupe();capBars();certSample()},250)}).observe(D.body,{childList:true,subtree:true});
(window.EXT_RENDER=window.EXT_RENDER||[]).push(()=>setTimeout(()=>{inject();dedupe();certSample()},50));
setTimeout(()=>{inject();dedupe();capBars();certSample()},800);
})();
