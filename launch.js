"use strict";
/* Mission Lab launch layer: Nujoom credit + achievements strip. No deps, additive, idempotent. */
(function(){
const TXT={
 en:{pill:"A <b>Nujoom Space Engineers</b> product",arts:"written lessons",lessons:"narrated video lessons",langs:"English + Arabic",
  mas:"<b>Najm</b> (نجم, \"star\") is the lab's official mascot. Mission Lab, with written articles and narrated videos, is the first product of <b>Nujoom Space Engineers</b>, a UAE space and robotics education startup. Nujoom (نجوم) means \"stars\".",
  foot:"Mission Lab is the first product of <b>Nujoom Space Engineers</b>"},
 ar:{pill:"منتج من&nbsp;<b>نجوم لمهندسي الفضاء</b>",arts:"درس مكتوب",lessons:"درس فيديو بالشرح",langs:"عربي + إنجليزي",
  mas:"<b>نجم</b>&nbsp;هي التميمة الرسمية للمعمل. معمل المهام أول منتج من&nbsp;<b>نجوم لمهندسي الفضاء</b>، شركة ناشئة إماراتية لتعليم الفضاء والروبوتكس (<b>نجوم</b> تعني النجوم).",
  foot:"معمل المهام أول منتج من&nbsp;<b>نجوم لمهندسي الفضاء</b>"}
};
const FACTS={
 en:["The Sun is a star. About 1.3 million Earths could fit inside it.","Sunlight takes about 8 minutes to reach Earth.","On Venus, one day is longer than one year.","Stars are born inside giant clouds of gas and dust called nebulae.","A teaspoon of a neutron star would weigh billions of tons.","The space station circles Earth every 90 minutes, so the crew sees about 16 sunrises a day.","The UAE's Hope probe reached Mars in February 2021.","There is no sound in space, because there is no air to carry it.","Jupiter's Great Red Spot is a storm bigger than Earth.","A satellite does not float. It keeps falling around Earth while moving sideways very fast.","Footprints on the Moon can last for a very long time, because there is no wind there.","Some of the stars you see at night are much bigger than our Sun."],
 ar:["الشمس نجمة. ويمكن أن تسع داخلها نحو 1.3 مليون كرة أرضية.","يستغرق ضوء الشمس نحو 8 دقائق ليصل إلى الأرض.","على كوكب الزهرة، اليوم الواحد أطول من السنة.","تولد النجوم داخل سحب ضخمة من الغاز والغبار تسمى السُّدُم.","معلقة صغيرة من نجم نيوتروني وزنها مليارات الأطنان.","تدور محطة الفضاء حول الأرض كل 90 دقيقة، فيرى الرواد نحو 16 شروقًا في اليوم.","مسبار الأمل الإماراتي وصل المريخ في فبراير 2021.","لا صوت في الفضاء، لأنه لا يوجد هواء لينقله.","البقعة الحمراء على المشتري عاصفة أكبر من الأرض.","القمر الصناعي لا يطفو. إنه يسقط حول الأرض طوال الوقت وهو يتحرك بسرعة جانبية كبيرة.","قد تبقى آثار الأقدام على القمر وقتًا طويلًا جدًا، لأنه لا يوجد هواء هناك.","بعض النجوم التي تراها في الليل أكبر بكثير من شمسنا."],
 t:{en:"Star fact",ar:"معلومة نجمية"}};
function fact(){const d=Math.floor(Date.now()/864e5),l=lang();return '<div class="ach-f"><i aria-hidden="true">✦</i><div><small>'+FACTS.t[l]+'</small><p>'+FACTS[l][d%FACTS[l].length]+'</p></div></div>'}
function lang(){try{return LANG==="ar"?"ar":"en"}catch(e){return "en"}}
function nArt(){let n=0;for(const k of ["LESSONS","ELEC","PROJECTS","ORBTYPES","CONCEPTS","SPACE_MORE","AI_MORE","AILESS"]){try{const a=eval(k);if(a&&a.length)n+=a.length}catch(e){}}try{n=Math.max(n,document.querySelectorAll('.lesson').length)}catch(e){}return n||198}
function nVid(){const d=window.NJVIDEOS&&window.NJVIDEOS.length;if(d)return d;const n=document.querySelectorAll("[id^=vid-],#orbvideo").length;return n>=66?n:138}
function build(){
  const L=TXT[lang()],n=nVid();
  const root=document.getElementById("homeRoot");
  if(root){
    const hero=root.querySelector(".hero");
    if(hero){
      let pill=hero.querySelector(".nj-pill");
      if(!pill){pill=document.createElement("div");pill.className="nj-pill";const k=hero.querySelector(".hero-kicker");hero.insertBefore(pill,k||hero.firstChild)}
      pill.innerHTML='<i aria-hidden="true">✦</i><span>'+L.pill+'</span>';
      let a=root.querySelector(".ach");
      if(!a){a=document.createElement("section");a.className="ach";hero.insertAdjacentElement("afterend",a)}
      a.setAttribute("aria-label","Mission Lab at a glance");
      a.innerHTML='<div class="ach-row"><div class="ach-c"><b>'+nArt()+'</b><span>'+L.arts+'</span></div><div class="ach-c"><b>'+n+'</b><span>'+L.lessons+'</span></div><div class="ach-c"><b>EN · ع</b><span>'+L.langs+'</span></div></div>'
       +fact()+'<div class="ach-m"><img src="assets/najm-mascot.svg" alt="" width="46" height="52"><p>'+L.mas+'</p></div>';
    }
  }
  const bb=document.querySelector(".brand b"),bs=document.querySelector(".brand small");
  if(bb){bb.removeAttribute("data-i18n");bb.textContent=lang()==="ar"?"نجوم":"Nujoom"}
  if(bs){bs.removeAttribute("data-i18n");bs.textContent=lang()==="ar"?"لمهندسي الفضاء · معمل المهام":"Space Engineers · Mission Lab"}
  document.title=lang()==="ar"?"نجوم · معمل المهام: روبوتكس وفضاء وذكاء اصطناعي":"Nujoom Mission Lab: Robotics, Space & AI in Python";
  const f=document.querySelector(".foot");
  if(f){let c=f.querySelector(".nj-credit");if(!c){c=document.createElement("span");c.className="nj-credit";f.appendChild(c)}c.innerHTML=L.foot}
}
let busy=false;
function run(){if(busy)return;busy=true;try{build()}finally{setTimeout(()=>{busy=false},0)}}
const mo=new MutationObserver(()=>{if(document.querySelector(".brand b")&&document.querySelector(".brand b").textContent.trim()==="Mission Lab")run();const r=document.getElementById("homeRoot");const need=r&&r.querySelector(".hero")&&!r.querySelector(".ach");if(need||(document.querySelector(".foot")&&!document.querySelector(".nj-credit")))run()});
mo.observe(document.body,{childList:true,subtree:true});
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest(".lang button"))setTimeout(run,120)});
/* stellar nursery: drifting nebula clouds, protostars that ignite into giant stars, faint constellation lines */
(function(){
  const cv=document.createElement("canvas");cv.className="nj-const";cv.setAttribute("aria-hidden","true");document.body.insertBefore(cv,document.body.firstChild);
  const x=cv.getContext("2d");const RM=matchMedia("(prefers-reduced-motion:reduce)").matches||matchMedia("(max-width:900px)").matches||matchMedia("(pointer:coarse)").matches; /* phones get one rich static frame: fullscreen canvas2d is the costliest decor */
  let W,H,D,small,clouds=[],stars=[],giants=[],last=0,t0=performance.now(),acc=0;
  const MOBILE=()=>innerWidth<700;
  function sprite(r,g,b){const s=64,c=document.createElement("canvas");c.width=c.height=s;const q=c.getContext("2d");
    const gr=q.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);gr.addColorStop(0,`rgba(${r},${g},${b},1)`);gr.addColorStop(.25,`rgba(${r},${g},${b},.45)`);gr.addColorStop(.6,`rgba(${r},${g},${b},.1)`);gr.addColorStop(1,`rgba(${r},${g},${b},0)`);
    q.fillStyle=gr;q.fillRect(0,0,s,s);return c}
  const CLOUD=[sprite(196,70,190),sprite(120,90,255),sprite(60,170,255),sprite(255,150,70)];
  const lerp=(a,b,u)=>a+(b-a)*u, clamp=v=>Math.max(0,Math.min(1,v));
  const cache={};
  function tint(u){ /* star temperature: red-orange -> gold -> white -> blue-white */
    let r,g,b;
    if(u<.3){const k=u/.3;r=255;g=lerp(80,190,k);b=lerp(50,110,k)}
    else if(u<.6){const k=(u-.3)/.3;r=255;g=lerp(190,245,k);b=lerp(110,230,k)}
    else{const k=clamp((u-.6)/.4);r=lerp(255,160,k);g=lerp(245,215,k);b=255}
    r=Math.round(r/16)*16;g=Math.round(g/16)*16;b=Math.round(b/16)*16;const key=r+","+g+","+b;
    return cache[key]||(cache[key]=sprite(Math.min(255,r),Math.min(255,g),Math.min(255,b)))}
  function init(){D=Math.min(devicePixelRatio||1,MOBILE()?1.5:2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0);
    const nc=MOBILE()?4:6;clouds=[];for(let i=0;i<nc;i++)clouds.push({x:Math.random()*W,y:Math.random()*H,r:(MOBILE()?200:300)+Math.random()*180,vx:(Math.random()-.5)*7,vy:(Math.random()-.5)*5,k:i%4,ph:Math.random()*6.3,a:.17+Math.random()*.1});
    const ns=Math.round(Math.min(MOBILE()?28:46,W*H/16000));stars=[];for(let i=0;i<ns;i++)stars.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.1,vy:(Math.random()-.5)*.1,r:Math.random()*1.3+.4,t:Math.random()*6.3,g:Math.random()<.2});
    giants=[];const ng=MOBILE()?4:7;for(let i=0;i<ng;i++)giants.push(birth(RM?.45+Math.random()*.3:Math.random()))}
  function birth(u0){const c=clouds[Math.floor(Math.random()*clouds.length)]||{x:W/2,y:H/2,r:200};
    return {x:Math.max(30,Math.min(W-30,c.x+(Math.random()-.5)*c.r*1.2)),y:Math.max(30,Math.min(H-30,c.y+(Math.random()-.5)*c.r*1.2)),life:24+Math.random()*14,u:u0||0,max:(MOBILE()?22:28)+Math.random()*18,ph:Math.random()*6.3,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2}}
  function drawGiant(g,tm){
    const u=g.u; let env=u<.82?1:clamp((1-u)/.18);                      /* fade out at end of life */
    const grow=u<.35?Math.pow(u/.35,1.6):1;                              /* protostar swells */
    const flare=u>=.35&&u<.5?Math.exp(-(u-.35)*22):0;                  /* ignition flash */
    const pulse=u>.35?1+.08*Math.sin(tm*1.3+g.ph):1;
    const r=(2+g.max*grow*(1+flare*.7))*pulse;
    const heat=u<.35?u/.35*.35:u<.6?.35+(u-.35)/.25*.3:.65+Math.min(.35,(u-.6)*1.2);
    const sp=tint(heat),R=r*(u<.35?5:6.5);
    x.globalAlpha=Math.min(1,(.35+.65*grow)*env*(u<.35?.75:.95)+flare*.4);
    x.drawImage(sp,g.x-R,g.y-R,R*2,R*2);
    /* birth cloud around a forming star */
    if(u<.55){x.globalAlpha=(1-u/.55)*.3*env;const cr=R*3.2;x.drawImage(CLOUD[(Math.floor(g.ph)%4)],g.x-cr,g.y-cr,cr*2,cr*2)}
    /* diffraction spikes on a mature giant */
    if(u>.4&&env>0){const L=r*5.5*(1+flare),a=Math.min(1,(u-.4)/.1)*.55*env;x.globalAlpha=a;x.strokeStyle="rgba(255,248,230,1)";x.lineWidth=1;x.beginPath();x.moveTo(g.x-L,g.y);x.lineTo(g.x+L,g.y);x.moveTo(g.x,g.y-L);x.lineTo(g.x,g.y+L);x.stroke()}
    /* white-hot core */
    x.globalAlpha=Math.min(1,grow*env);x.fillStyle="#fffdf3";x.beginPath();x.arc(g.x,g.y,Math.max(.8,r*.16),0,6.3);x.fill();x.globalAlpha=1}
  function frame(now){
    if(!RM){requestAnimationFrame(frame)}
    if(document.documentElement.classList.contains("calm"))return;
    const dt=Math.min(.1,(now-last)/1000||.016);
    if(!RM&&MOBILE()){acc+=dt;if(acc<.033)return;}   /* ~30 fps on phones */
    const step=RM?0:Math.max(dt,acc||dt);acc=0;last=now;const tm=(now-t0)/1000;
    x.clearRect(0,0,W,H);
    x.globalCompositeOperation="lighter";
    for(const c of clouds){c.x+=c.vx*step;c.y+=c.vy*step;if(c.x<-c.r)c.x=W+c.r;if(c.x>W+c.r)c.x=-c.r;if(c.y<-c.r)c.y=H+c.r;if(c.y>H+c.r)c.y=-c.r;
      x.globalAlpha=c.a*(.75+.25*Math.sin(tm*.25+c.ph));x.drawImage(CLOUD[c.k],c.x-c.r,c.y-c.r,c.r*2,c.r*2)}
    x.globalAlpha=1;
    for(const g of giants){g.x+=g.vx*step;g.y+=g.vy*step;g.u+=step/g.life;if(g.u>=1)Object.assign(g,birth(0));drawGiant(g,tm)}
    x.globalCompositeOperation="source-over";
    const L=W<600?100:140;
    for(let i=0;i<stars.length;i++){const a=stars[i];a.x+=a.vx*step*60;a.y+=a.vy*step*60;a.t+=step*1.2;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
      for(let j=i+1;j<stars.length;j++){const b=stars[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;if(d<L*L){const dd=Math.sqrt(d);x.strokeStyle="rgba(255,212,121,"+(.13*(1-dd/L))+")";x.lineWidth=.7;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}}
    for(const a of stars){const o=.5+.5*Math.sin(a.t);x.fillStyle=a.g?"rgba(255,212,121,"+(.5+.5*o)+")":"rgba(220,235,255,"+(.3+.55*o)+")";x.beginPath();x.arc(a.x,a.y,a.r*(a.g?1.5:1),0,6.3);x.fill()}
  }
  init();if(RM){frame(performance.now())}else requestAnimationFrame(frame);
  let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{init();if(RM)frame(performance.now())},250)});
})();
window.addEventListener("load",()=>setTimeout(run,300));
})();
