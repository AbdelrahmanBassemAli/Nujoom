"use strict";
/* Nujoom cinema home (round-7 concept) for the live Mission Lab.
   Replaces renderHome() output with the approved cinematic page and keeps every
   existing feature wired: search, quick actions, audience switch (gates hub),
   daily challenge, rank/missions, paths, live satellite, class panel, install.
   The rest of the site is restyled by nujoom.css. */
(function(){
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const ar=()=>((window.LANG||document.documentElement.lang||"en")==="ar");
const T=(en,ar_) => ar()?ar_:en;
const YT="https://youtu.be/wK-YgTdvy6o";

/* ---------- data ---------- */
const TRACKS1=[["robotics","nj-robotics","ROBOTICS"],["rsense","","REMOTE SENSING"],["wx","nj-sun","SPACE WEATHER"],["orbmech","","ORBITAL MECHANICS"],["cubesat","nj-cubesat","CUBESAT DESIGN"],["astro","","ASTRONOMY"],["speng","nj-speng","SPACE ENGINEERING"]];
const TRACKS2=[["sdata","SPACE DATA"],["satml","SATELLITE ML"],["gnav","GNSS"],["mphys","MATH & PHYSICS"],["ctrlest","CONTROL & ESTIMATION"],["uae","SPACE IN THE UAE"],["kphys","NUMBER & FORCE"],["books","LIBRARY"]];
const AREA_KEY={robotics:"areaRobotics",space:"areaSpace",ai:"areaAi",cubesat:"areaCubesat",rover:"areaRover",rsense:"areaRsense",astro:"areaAstro",speng:"areaSpeng",uae:"areaUae",mphys:"areaMphys",wx:"areaWx",sdata:"areaSdata",gnav:"areaGnav",satml:"areaSatml",ctrlest:"areaCtrlest",orbmech:"areaOrbmech",kphys:"areaKphys",books:"navBooks"};
const ORBITS=[
 {k:"LEO",ar:"مدار أرضي منخفض",en:"Low Earth orbit",dar:"من ١٦٠ إلى ٢٠٠٠ كم فوق رأسك: محطة الفضاء، وأقمار التصوير، والكيوبسات الصغيرة.",den:"160 to 2,000 km overhead: the space station, imaging satellites and small CubeSats."},
 {k:"MEO",ar:"مدار أرضي متوسط",en:"Medium Earth orbit",dar:"على ارتفاع يقارب ٢٠٢٠٠ كم تعيش أقمار الملاحة التي يعرف بها هاتفك مكانه.",den:"Around 20,200 km up live the navigation satellites your phone uses to know where it is."},
 {k:"GEO",ar:"مدار ثابت بالنسبة للأرض",en:"Geostationary orbit",dar:"٣٥٧٨٦ كم: القمر يبقى فوق نقطة واحدة، فتصير الاتصالات ورصد الطقس ممكنة.",den:"35,786 km: the satellite holds one point in the sky, which is what makes comms and weather watching possible."},
 {k:"SSO",ar:"مدار متزامن مع الشمس",en:"Sun-synchronous orbit",dar:"يمرّ فوق المكان نفسه في الساعة نفسها كل يوم — هذه عين الاستشعار عن بعد.",den:"It crosses the same place at the same hour every day — the eye of remote sensing."}
];

function nameOf(a){
  try{ if(window.njLabName) return window.njLabName(a, !!(window.kidMode&&window.kidMode())); }catch(e){}
  const k=AREA_KEY[a]; return (window.t?t(k):k)||a;
}
function areaDesc(a){
  const k="areaDesc"+a[0].toUpperCase()+a.slice(1);
  try{ return (window.t?t(k):"")||""; }catch(e){ return ""; }
}
function trackProg(a){
  try{
    const ls=$$("#area-"+a+" .lesson"); if(!ls.length) return "";
    const ds=new Set(JSON.parse(localStorage.getItem("lab-done")||"[]"));
    let n=0; ls.forEach(l=>{const k=$(".l-done",l); if(k&&ds.has(k.dataset.k)) n++;});
    return T(n+" / "+ls.length+" "+t("learnedOf"), n+" / "+ls.length+" "+t("learnedOf"));
  }catch(e){ return ""; }
}
function nLessons(){
  let n=0;
  try{ n=[LESSONS,ELEC,PROJECTS,ORBTYPES,CONCEPTS,SPACE_MORE,AI_MORE,AILESS,RVL].reduce((s,a)=>s+(a&&a.length?a.length:0),0); }catch(e){}
  try{ n=Math.max(n, document.querySelectorAll(".lesson").length); }catch(e){}
  return n||210;
}
function nVids(){ return (window.NJVIDEOS&&window.NJVIDEOS.length)||138; }

/* ---------- cinematic theme lock: the approved design is dark only ---------- */
(function(){
  const root=document.documentElement;
  function force(){ if(root.dataset.theme!=="dark"){ root.dataset.theme="dark"; } try{ localStorage.setItem("nj-theme","dark"); }catch(e){} }
  force();
  try{ new MutationObserver(force).observe(root,{attributes:true,attributeFilter:["data-theme"]}); }catch(e){}
  document.addEventListener("click",function(ev){
    const b=ev.target&&ev.target.closest&&ev.target.closest("#themeBtn");
    if(!b) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    try{ if(window.toast) toast(T("Nujoom uses one cinematic theme now.","نجوم يستخدم الآن ثيمًا سينمائيًا واحدًا.")); }catch(e){}
  },true);
})();

/* ---------- home HTML ---------- */
function cardHTML(a,ph,en,i,small){
  const nm=nameOf(a), ds=areaDesc(a), pg=trackProg(a);
  const body=`<div class="n">${String(i+1).padStart(2,"0")}</div><h5>${nm}</h5><div class="en">${en}</div><p>${ds}</p>${pg?`<div class="nj-card-prog">${pg}</div>`:""}`;
  if(ph) return `<article class="card nj-card shot" role="button" tabindex="0" data-nj-go="${a}"><div class="ph"><img src="assets/img/${ph}.jpg" alt="" loading="lazy"></div><div class="body">${body}</div></article>`;
  return `<article class="card nj-card" role="button" tabindex="0" data-nj-go="${a}">${body}</article>`;
}

function orbitHTML(){
  const o=ORBITS;
  return `<section class="nj-sec nj-orbit" id="njOrbit">
    <div class="nj-orbit-pin">
      <div class="nj-orbit-bg" id="njOrbitBg"><img src="assets/img/nj-orbit.jpg" alt=""></div>
      <div class="nj-orbit-grad"></div>
      <div class="nj-bigidx" id="njGhost">02</div>
      <svg class="nj-rings" id="njRings" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <g id="njRingsG">
          <ellipse class="ring" data-i="3" cx="720" cy="470" rx="620" ry="300" transform="rotate(-26 720 470)" vector-effect="non-scaling-stroke"></ellipse>
          <ellipse class="ring" data-i="2" cx="720" cy="470" rx="480" ry="232" vector-effect="non-scaling-stroke"></ellipse>
          <ellipse class="ring" data-i="1" cx="720" cy="470" rx="340" ry="164" vector-effect="non-scaling-stroke"></ellipse>
          <ellipse class="ring on" data-i="0" cx="720" cy="470" rx="200" ry="96" vector-effect="non-scaling-stroke"></ellipse>
          <ellipse id="njComet" cx="720" cy="470" rx="200" ry="96" vector-effect="non-scaling-stroke"></ellipse>
          <circle id="njSat" r="3.6" fill="#e6a04c"></circle>
        </g>
      </svg>
      <div class="nj-orbit-ui" id="njOrbitStage">
        <div class="nj-panels-wrap">
          <div class="nj-orbit-hint" id="njOrbitHint"><b>›</b><span>${T("Swipe sideways","اسحب للجانب")}</span><b>‹</b></div>
          <div class="nj-panels" id="njPanels">
            ${o.map((x,i)=>`<article class="nj-panel"><div class="pnum">0${i+1} / ${x.k}</div><h3>${x.k}</h3><h4>${T(x.en,x.ar)}</h4><p>${T(x.den,x.dar)}</p><a class="nj-orbit-go" href="#space" data-nj-go="space">${T("Open the orbits track","افتح مسار المدارات")} →</a></article>`).join("")}
          </div>
        </div>
        <div class="nj-orbit-rail" id="njRail">
          ${o.map((x,i)=>`<button class="nj-rbtn${i===0?" on":""}" type="button" data-i="${i}"><span>0${i+1}</span><i></i></button>`).join("")}
        </div>
      </div>
    </div>
  </section>`;
}

function libHTML(){
  const kid=!!(window.kidMode&&window.kidMode());
  const t1=TRACKS1, t2=TRACKS2.filter(x=>!kid||!["mphys","ctrlest","orbmech","satml","gnav","sdata","wx"].includes(x[0]));
  const extra=Math.max(0,t2.length-3);
  return `<section class="nj-sec nj-lib" id="njLib">
    <div class="nj-lib-pin">
      <div class="nj-lib-head">
        <div class="nj-label"><b>03</b><span>${T("Library","المكتبة")}</span><s></s></div>
        <h2>${T("Seven headline tracks, from Arduino <b>to orbit</b>.","سبعة مسارات أساسية، من الأردوينو <b>إلى المدار</b>.")}</h2>
        <p>${T("Each track is a sequence of lessons, in two languages, with a video for every one.","كل مسار دروس متسلسلة، بلغتين، ومع فيديو لكل درس.")}</p>
      </div>
      <div class="nj-lib-rows">
        <div class="nj-strip" id="njStrip">${t1.map((x,i)=>cardHTML(x[0],x[1],x[2],i)).join("")}</div>
        <div class="nj-strip two" id="njStrip2">
          ${t2.slice(0,3).map((x,i)=>cardHTML(x[0],"",x[1],7+i,true)).join("")}
          ${extra>0?`<article class="card nj-card ghost" role="button" tabindex="0" data-nj-go="home"><div class="n">…</div><h5>${T("+ "+extra+" more tracks","+ "+extra+" مسارات أخرى")}</h5><div class="en">${t1.length+t2.length} total</div><p>${T("on the full site, same shape.","على الموقع الكامل، بنفس الشكل.")}</p></article>`:""}
        </div>
      </div>
      <div class="nj-lib-foot"><span>${T("Drag","اسحب")}</span><s></s><span>03</span></div>
    </div>
  </section>`;
}

function featuredVideo(){
  const vs=(window.NJVIDEOS||[]);
  if(!vs.length) return null;
  const l=ar()?"ar":"en";
  const pick=vs.find(v=>v.id==="vid-leo")||vs.find(v=>v.land)||vs[0];
  let title=(pick.title&&(pick.title[l]||pick.title.en))||pick.id;
  title=title.replace(/^(Watch|Video):\s*/i,"").replace(/^(شاهد|فيديو):\s*/,"");
  return {id:pick.id,area:pick.area,title,hint:(pick.hint&&(pick.hint[l]||pick.hint.en))||""};
}

function lessonHTML(){
  const v=featuredVideo();
  const ar_=ar();
  const sub = ar_ ? "كل درس يبدأ بصورة حقيقية من الفضاء، وجملة واحدة تشرحها، وسطر كود تبنيه بنفسك."
                  : "Every lesson opens on a real photograph from space, one sentence that explains it, and a line of code you build yourself.";
  return `<section class="nj-sec nj-lesson" id="njLesson">
    <div class="nj-lesson-pin">
      <div class="nj-player" id="njPlayer" role="button" tabindex="0" data-nj-play="${v?v.id:""}">
        <img src="assets/img/nj-lab.jpg" alt="">
        <div class="nj-player-grad"></div>
        <div class="nj-player-ui">
          <div class="nj-p-top">
            <div class="crumb"><span class="dot"></span><span>${v?esc(v.title):T("The Lab","المعمل")}</span></div>
            <span>${T("Video lesson","درس بالفيديو")}</span>
          </div>
          <div class="nj-p-bot">
            <p class="nj-sub">${sub}</p>
            <div class="nj-p-title">
              <h3>${v?esc(v.title):T("The Lab","المعمل")}</h3>
              <span>${v?esc(v.hint).slice(0,90):""}</span>
            </div>
            <span class="nj-p-play">▶ ${T("Play this lesson","شغّل هذا الدرس")}</span>
            <div class="nj-timeline"><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i></div>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function ctaHTML(){
  return `<section class="nj-sec nj-cta" id="njCta">
    <div class="nj-cta-bg"><img src="assets/img/nj-sun.jpg" alt=""></div>
    <div class="nj-cta-fade"></div>
    <div class="nj-label"><b>05</b><span>${T("Start","البداية")}</span><s></s></div>
    <h2>${T("The whole idea<br>is <b>one lesson</b>.","الفكرة كلها<br><b>درس واحد</b>.")}</h2>
    <div class="nj-cta-row">
      <a class="nj-btn solid" href="#njLib"><span>${T("Start the mission","ابدأ الرحلة")}</span> <span>←</span></a>
      <a class="nj-btn ghost" href="#library">${T("Browse the library","تصفّح المكتبة")}</a>
      <a class="nj-btn ghost" href="${YT}" target="_blank" rel="noopener">▶ ${T("Watch on YouTube","شاهد على يوتيوب")}</a>
    </div>
    <div class="nj-cta-foot">
      <span>${T("Nujoom · Mission Lab","نجوم · معمل المهام")}</span>
      <span><a href="${YT}" target="_blank" rel="noopener">YouTube</a></span>
      <span>${new Date().getFullYear()}</span>
    </div>
  </section>`;
}

function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }

function njHTML(){
  const last=(function(){try{return JSON.parse(localStorage.getItem("lab-last"))||null}catch(e){return null}})();
  const cont=last?`<a class="nj-btn ghost" href="#" data-nj-cont="${esc(last.id)}" style="margin-top:22px">${T("Continue: ","أكمل: ")}${esc((last.title||last.id))} →</a>`:"";
  return `
<header class="hero" id="hero">
  <div class="nj-hero-media" id="njHeroMedia"><img src="assets/img/nj-earth.jpg" alt=""></div>
  <div class="nj-hero-grad"></div>
  <div class="nj-hero-tools">
    <div class="nj-search"><input id="hubSearch" type="search" autocomplete="off" placeholder="${esc(t("searchPh"))}" aria-label="${esc(t("searchPh"))}"><div class="search-res" id="searchRes" hidden></div></div>
    <div class="nj-quickrow">
      <button type="button" data-qa="nova"><i>✦</i> ${esc(t("qaNova"))}</button>
      <button type="button" data-qa="listen"><i>🎙</i> ${esc(t("qaListen"))}</button>
      <button type="button" data-qa="quiz"><i>?</i> ${esc(t("qaQuiz"))}</button>
      <button type="button" data-qa="code"><i>{ }</i> ${esc(t("qaCode"))}</button>
      <button type="button" data-qa="cap"><i>🚀</i> ${esc(t("qaCap"))}</button>
      <button type="button" data-qa="prog"><i>📈</i> ${esc(t("qaProg"))}</button>
    </div>
    <a class="nj-yt" href="${YT}" target="_blank" rel="noopener"><b>▶</b> ${T("Watch on YouTube","شاهد على يوتيوب")}</a>
  </div>
  <div class="nj-hero-copy" id="njHeroCopy">
    <p class="nj-kicker"><b>NUJOOM SPACE ENGINEERS</b><s></s><span>${T("Mission Lab","معمل المهام")}</span></p>
    <h1 class="nj-wordmark">${T("Nujoom","نجوم")}</h1>
    <p class="nj-lede">${T("Robotics, space and AI, learned in Python — one lesson at a time.","روبوتات وفضاء وذكاء اصطناعي، تتعلّمها ببايثون — درس واحد في كل مرة.")}</p>
    <div class="nj-hero-meta">
      <span id="njLessCount">${T(nLessons()+" lessons",nLessons()+" درسًا")}</span>
      <span>${T(nVids()+" narrated videos",nVids()+" درسًا بالفيديو")}</span>
      <span>${T("Two languages","لغتان")}</span>
    </div>
    ${cont}
  </div>
  <div class="nj-cue"><em></em><span>${T("Scroll","انزل")}</span></div>
</header>

<section class="nj-sec" id="njIntro">
  <div class="nj-label"><b>01</b><span>${T("The idea","الفكرة")}</span><s></s></div>
  <div class="nj-stmt-grid">
    <h2 class="nj-statement" data-rv>${T("From your first line of Python…<em>to an orbit around Earth.</em>","من أول سطر بايثون…<em>إلى مدار حول الأرض.</em>")}</h2>
    <p class="nj-note" data-rv>${T("Every lesson opens on a real photograph from space, one sentence that explains it, and a line of code you build yourself. No slides, no filler — a mission you finish and understand.","كل درس يبدأ بصورة حقيقية من الفضاء، وجملة واحدة تشرحها، وسطر كود تبنيه بنفسك. لا شرائح ولا حشو — مهمة تُنجزها وتفهمها.")}</p>
  </div>
</section>

${orbitHTML()}
${libHTML()}
${lessonHTML()}
${ctaHTML()}

<section class="panel cl-panel" id="classPanel"></section>
<section class="panel install-card"><div><h2>${esc(t("installTitle"))}</h2><p>${esc(t("installBody"))}</p><p class="muted">${esc(t("installAndroid"))}<br>${esc(t("installIos"))}</p></div><button type="button" class="primary" id="installNow">${esc(t("installNow"))}</button></section>
`;
}

/* ---------- render ---------- */
function njHome(){
  const root=document.getElementById("homeRoot"); if(!root) return;
  root.innerHTML=njHTML();
  bind(root);
  Engine.measure();
  setTimeout(()=>{ try{ const el=document.getElementById("njLessCount"); if(el){ const n=nLessons(); el.textContent=T(n+" lessons", n+" درسًا"); } }catch(e){} },1200);
}

function bind(root){
  $$("[data-nj-go]",root).forEach(el=>{
    const go=e=>{ e.preventDefault(); const a=el.dataset.njGo; if(a==="home"){window.scrollTo({top:0,behavior:"smooth"});return;} if(window.setArea)setArea(a); window.scrollTo({top:0}); };
    el.addEventListener("click",go);
    el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go(e)}});
  });
  const si=$("#hubSearch",root);
  if(si&&window.runSearch){ si.addEventListener("input",()=>runSearch(si.value)); }
  $$("[data-qa]",root).forEach(b=>b.addEventListener("click",()=>quickAction(b.dataset.qa)));
  const cont=$("[data-nj-cont]",root);
  if(cont) cont.addEventListener("click",e=>{e.preventDefault(); if(window.openLesson)openLesson(cont.dataset.njCont)});
  const inst=$("#installNow",root);
  if(inst) inst.addEventListener("click",()=>{try{window.doInstall&&window.doInstall()}catch(e){}});
  const pl=$("#njPlayer",root);
  if(pl) pl.addEventListener("click",()=>{
    const id=pl.dataset.njPlay; if(!id) return;
    const el=document.getElementById(id); if(!el) return;
    const sec=el.closest(".area"); if(sec&&window.setArea)setArea(sec.id.replace("area-",""));
    setTimeout(()=>{el.scrollIntoView({behavior:"smooth",block:"start"}); const b=el.querySelector(".vid-tr-btn"); if(b&&b.getAttribute("aria-expanded")!=="true") b.click();},60);
  });
}

function quickAction(q){
  try{
    if(q==="nova"){ window.gotoNova&&gotoNova(); }
    else if(q==="listen"){ const b=$("#listenOpen"); if(b)b.click(); }
    else if(q==="code"){ if(window.njPyLab)njPyLab.open(); }
    else if(q==="cap"){ if(window.njCapstone)njCapstone.open(); }
    else if(q==="prog"){ if(window.njProgress)njProgress.open(); }
    else if(q==="quiz"){ let la=null; try{la=JSON.parse(localStorage.getItem("lab-last")||"null")}catch(e){}
      const qa=(la&&la.area&&document.getElementById("quiz-"+la.area))?la.area:"robotics";
      setArea(qa);
      const jump=()=>{const el=document.getElementById("quiz-"+qa)||$("#quiz-robotics"); const sn=$("#subnav"); const y=el.getBoundingClientRect().top+scrollY-((sn?sn.offsetHeight:0)+16); window.scrollTo({top:Math.max(0,y),behavior:"instant"})};
      [120,500,1000].forEach(ms=>setTimeout(jump,ms));
    }
  }catch(e){ console.warn("nj quick",e); }
}

/* ==========================================================================
   Cinematic scroll engine (hero parallax, orbit chapters, filmstrip, player)
   ========================================================================== */
const Engine=(function(){
  let M={}, RV_T=[], RV_P=[];
  let raf=null, ang=0.7, satRun=false, satRAF=null;
  let orbitI=0, drag=0, W=1, sx=0, sy=0, pid=null, decided=false, horizontal=false, wheelLock=false;
  const RING=[{rx:200,ry:96,rot:0},{rx:340,ry:164,rot:0},{rx:480,ry:232,rot:0},{rx:620,ry:300,rot:-26}];
  let curRx=200,curRy=96,tgtRx=200,tgtRy=96,ringRAF=null;
  const q=s=>document.querySelector(s), qa=s=>Array.from(document.querySelectorAll(s));
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));

  function parts(){ return {
    root:q("#homeRoot"), hero:q("#homeRoot .hero"), media:q("#njHeroMedia"), copy:q("#njHeroCopy"),
    orbit:q("#njOrbit"), orbitBg:q("#njOrbitBg"), panels:q("#njPanels"), stage:q("#njOrbitStage"),
    panelsWrap:q(".nj-panels-wrap"), hint:q("#njOrbitHint"), ringsG:q("#njRingsG"), comet:q("#njComet"), sat:q("#njSat"),
    rail:qa("#njRail .nj-rbtn"), ringEls:qa("#njRings .ring").sort((a,b)=>(+a.dataset.i)-(+b.dataset.i)),
    lib:q("#njLib"), strip:q("#njStrip"), strip2:q("#njStrip2"), libPin:q(".nj-lib-pin"),
    lesson:q("#njLesson"), player:q("#njPlayer"), ghost:q("#njGhost"),
    reveals:qa("#homeRoot [data-rv]")
  };}

  function measure(){
    const P=parts(); if(!P.root||!P.hero){ M={}; return; }
    const y=scrollY;
    M.max=document.documentElement.scrollHeight-innerHeight;
    M.heroTop=P.hero.getBoundingClientRect().top+y;
    if(P.orbit){ M.orbitTop=P.orbit.getBoundingClientRect().top+y; }
    if(P.lib){ M.libTop=P.lib.getBoundingClientRect().top+y; M.libH=Math.max(1,P.lib.offsetHeight-innerHeight);
      M.libDist=P.strip?Math.max(0,P.strip.scrollWidth-P.libPin.clientWidth):0;
      M.libDist2=P.strip2?Math.max(0,P.strip2.scrollWidth-P.libPin.clientWidth):0;
      M.libDrive=innerWidth>820;
      if(!M.libDrive){ if(P.strip)P.strip.style.transform='none'; if(P.strip2)P.strip2.style.transform='none'; }
    }
    if(P.lesson){ M.lessonTop=P.lesson.getBoundingClientRect().top+y; M.lessonH=Math.max(1,P.lesson.offsetHeight-innerHeight); }
    if(P.ringsG) P.ringsG.setAttribute('transform', innerWidth<=820?'translate(720 470) scale(0.3) translate(-720 -470)':'');
    if(P.panelsWrap) W=Math.max(1,P.panelsWrap.clientWidth);
    renderOrbit(false);
    if(P.orbitBg) P.orbitBg.style.transform='translate3d('+((orbitI-1.5)*-1.4).toFixed(1)+'%,0,0) scale(1.12)';
    placeSat();
    RV_T=P.reveals.map(el=>{ const t=el.style.transform; el.style.transform='none'; const v=el.getBoundingClientRect().top+scrollY; el.style.transform=t; return v; });
    RV_P=P.reveals.map(()=>-1);
  }

  function renderOrbit(anim){
    const P=parts(); if(!P.panels) return;
    const panels=Array.from(P.panels.children);
    for(let i=0;i<panels.length;i++){
      const el=panels[i], d=i-orbitI, x=d*W+drag;
      el.style.transition=anim?'transform .58s cubic-bezier(.22,.61,.36,1)':'none';
      el.style.transform='translate3d('+x.toFixed(1)+'px,0,0)';
      el.style.visibility=(Math.abs(x)>W*1.15)?'hidden':'visible';
      el.style.pointerEvents=(d===0&&!drag)?'auto':'none';
    }
    P.rail.forEach((b,i)=>b.classList.toggle('on',i===orbitI));
  }
  function placeSat(){
    const P=parts(); if(!P.sat||!P.comet) return;
    const rot=RING[orbitI].rot, th=rot*Math.PI/180, c=Math.cos(th), sn=Math.sin(th);
    const x=curRx*Math.cos(ang), yy=curRy*Math.sin(ang);
    P.sat.setAttribute('cx',(720+x*c-yy*sn).toFixed(1));
    P.sat.setAttribute('cy',(470+x*sn+yy*c).toFixed(1));
    const len=Math.PI*(3*(curRx+curRy)-Math.sqrt((3*curRx+curRy)*(curRx+3*curRy)));
    P.comet.setAttribute('rx',curRx.toFixed(1)); P.comet.setAttribute('ry',curRy.toFixed(1));
    P.comet.setAttribute('transform', rot?('rotate('+rot+' 720 470)'):'');
    P.comet.setAttribute('stroke-dasharray',(len*0.18).toFixed(1)+' '+len.toFixed(1));
    P.comet.setAttribute('stroke-dashoffset',(-len*((ang%(Math.PI*2))/(Math.PI*2))).toFixed(1));
  }
  function tickRing(){
    curRx+=(tgtRx-curRx)*0.2; curRy+=(tgtRy-curRy)*0.2;
    if(Math.abs(tgtRx-curRx)>0.4||Math.abs(tgtRy-curRy)>0.4){ placeSat(); ringRAF=requestAnimationFrame(tickRing); }
    else { curRx=tgtRx; curRy=tgtRy; placeSat(); ringRAF=null; }
  }
  function orbitVisible(){ return M.orbitTop!=null && scrollY < M.orbitTop+innerHeight*1.05 && scrollY+innerHeight > M.orbitTop-innerHeight*0.4; }
  function satTick(){ if(!orbitVisible()){ satRun=false; return; } ang+=0.0055; placeSat(); satRAF=requestAnimationFrame(satTick); }
  function startSat(){ if(!satRun){ satRun=true; satRAF=requestAnimationFrame(satTick); } }
  function setOrbit(i,anim){
    const P=parts();
    i=Math.max(0,Math.min(3,i));
    if(i===orbitI){ drag=0; renderOrbit(anim); return; }
    orbitI=i; drag=0; tgtRx=RING[i].rx; tgtRy=RING[i].ry;
    P.ringEls.forEach((el,k)=>el.classList.toggle('on',k===i));
    if(!ringRAF) ringRAF=requestAnimationFrame(tickRing);
    if(P.orbitBg) P.orbitBg.style.transform='translate3d('+((i-1.5)*-1.4).toFixed(1)+'%,0,0) scale(1.12)';
    renderOrbit(anim);
    if(P.hint) P.hint.classList.add('off');
    startSat();
  }

  /* delegated interaction (bound once) */
  document.addEventListener('pointerdown',e=>{
    const st=e.target.closest&&e.target.closest('#njOrbitStage'); if(!st) return;
    if(e.button!==0 || e.target.closest('.nj-rbtn') || e.target.closest('a')) return;
    pid=e.pointerId; sx=e.clientX; sy=e.clientY; decided=false; horizontal=false; drag=0;
  });
  document.addEventListener('pointermove',e=>{
    if(pid===null||pid!==e.pointerId) return;
    const st=q('#njOrbitStage'); if(!st) return;
    const dx=e.clientX-sx, dy=e.clientY-sy;
    if(!decided){ if(Math.abs(dx)<7&&Math.abs(dy)<7) return; decided=true; horizontal=Math.abs(dx)>Math.abs(dy)*1.15;
      if(horizontal){ st.classList.add('drag'); try{st.setPointerCapture(e.pointerId)}catch(_){} } }
    if(!horizontal) return;
    const atEnd=(orbitI===0&&dx>0)||(orbitI===3&&dx<0);
    drag=atEnd?dx*0.32:dx; renderOrbit(false);
  });
  function endDrag(){ if(pid===null) return; pid=null; const st=q('#njOrbitStage'); if(st)st.classList.remove('drag');
    if(!horizontal){ return; } horizontal=false;
    const far=Math.abs(drag)>W*0.5, near=Math.abs(drag)>W*0.15; let step=0;
    if(far||near) step=drag<0?1:-1;
    setOrbit(orbitI+step,true); drag=0; }
  document.addEventListener('pointerup',endDrag);
  document.addEventListener('pointercancel',endDrag);
  document.addEventListener('wheel',e=>{
    if(!orbitVisible()) return; const st=e.target.closest&&e.target.closest('#njOrbitStage'); if(!st) return;
    if(Math.abs(e.deltaX)>Math.abs(e.deltaY)*1.05 && Math.abs(e.deltaX)>4){
      e.preventDefault(); if(wheelLock) return; wheelLock=true; setTimeout(()=>{wheelLock=false},620);
      setOrbit(orbitI+(e.deltaX>0?-1:1),true);
    }
  },{passive:false});
  document.addEventListener('click',e=>{
    const b=e.target.closest&&e.target.closest('#njRail .nj-rbtn'); if(b) setOrbit(+b.dataset.i,true);
  });
  window.addEventListener('keydown',e=>{
    if(!orbitVisible()) return;
    if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if(e.key==='ArrowLeft') setOrbit(orbitI+1,true);
    else if(e.key==='ArrowRight') setOrbit(orbitI-1,true);
  });

  function frame(){
    const P=parts(); if(!P.root||!P.hero) return;
    const y=scrollY, vh=innerHeight;
    const bar=q('.nj-bar'); if(bar) bar.style.width=(M.max>0?(y/M.max*100):0)+'%';
    /* hero parallax */
    const hp=clamp((y-M.heroTop)/vh);
    if(P.media) P.media.style.transform='translate3d(0,'+(hp*7).toFixed(2)+'%,0) scale('+(1+hp*0.16).toFixed(3)+')';
    if(P.copy){ P.copy.style.transform='translate3d(0,'+(hp*-90).toFixed(1)+'px,0)'; P.copy.style.opacity=String(1-clamp(hp*1.5)); }
    /* reveals */
    for(let i=0;i<P.reveals.length;i++){
      const top=RV_T[i]-y; if(top>vh+140||top<-280) continue;
      const p=clamp((vh*0.94-top)/(vh*0.5)); if(Math.abs(p-RV_P[i])<0.006) continue;
      RV_P[i]=p; P.reveals[i].style.opacity=String(p);
      P.reveals[i].style.transform='translate3d(0,'+((1-p)*42).toFixed(1)+'px,0)';
    }
    /* library filmstrip */
    if(M.libDrive&&P.lib){
      const lp2=clamp((y-M.libTop)/M.libH);
      const sign=(document.documentElement.dir==='ltr')?-1:1;
      if(P.strip) P.strip.style.transform='translate3d('+(sign*lp2*M.libDist).toFixed(1)+'px,0,0)';
      if(P.strip2) P.strip2.style.transform='translate3d('+(sign*lp2*M.libDist2).toFixed(1)+'px,0,0)';
    }
    /* lesson */
    if(P.lesson&&P.player){
      const lprog=clamp((y-M.lessonTop)/M.lessonH);
      P.player.style.transform='scale('+(1-lprog*0.14).toFixed(3)+')';
      const br=Math.round(lprog*14*2)/2;
      if(P.player._br!==br){ P.player._br=br; P.player.style.borderRadius=br+'px'; }
    }
    if(orbitVisible()) startSat();
  }
  function onScroll(){ if(raf) return; raf=requestAnimationFrame(()=>{raf=null;frame();}); }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',()=>{measure();frame();});
  window.addEventListener('load',()=>{measure();frame();});
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>{measure();frame();});

  return {measure,frame};
})();

/* ---------- boot ---------- */
function install(){
  if(!document.querySelector('.nj-grain')){
    const g=document.createElement('div'); g.className='nj-grain'; g.setAttribute('aria-hidden','true'); document.body.appendChild(g);
    const v=document.createElement('div'); v.className='nj-vig'; v.setAttribute('aria-hidden','true'); document.body.appendChild(v);
    const b=document.createElement('div'); b.className='nj-bar'; b.setAttribute('aria-hidden','true'); document.body.appendChild(b);
  }
  window.renderHome=function(){ try{njHome();}catch(e){ console.warn('njHome',e); } };
}
install();
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",()=>{ if(window.renderHome===undefined) return; njHome(); });
else setTimeout(()=>{ if(document.getElementById("homeRoot")&&!document.querySelector("#homeRoot .nj-wordmark")) njHome(); },300);
window.njHome={render:njHome,engine:Engine};
})();
