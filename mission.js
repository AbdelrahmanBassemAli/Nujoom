"use strict";
/* Najm's Mission: a 5-step story campaign inside the gates. The child builds a
   CubeSat part by part, orders the flight code, launches it, catches data in
   orbit, and earns a printable certificate. Progress and the child's name stay
   in localStorage (nj-camp); nothing leaves the device, no AI involved.
   Opened from the golden strip in the gates hangar (gates.js). */
(function(){
const KEY="nj-camp";
Object.assign(STR.en,{
 mcTitle:"Najm's Mission",mcClose:"Close",mcNext:"Next",mcBack:"Back",mcStart:"Start the mission",
 mcIntro:"Hi! I'm Najm. A tiny satellite is waiting in the hangar. Help me build it, teach it to talk, launch it and catch its first messages from space!",
 mcB1:"Power first: tap the solar panel.",mcB2:"Add the battery to store the power.",mcB3:"Now the brain: the satellite computer.",mcB4:"Last part: the antenna, so it can talk to Earth.",mcBDone:"It works! Your CubeSat is ready.",
 mcP1:"Solar panel",mcP2:"Battery",mcP3:"Computer",mcP4:"Antenna",
 mcC1:"Put the flight code in the right order.",mcCHint:"It wakes up first, says hello, then sleeps.",mcCDone:"Code uploaded! The satellite knows what to do.",
 mcL1:"Everything is ready. Press the big red button!",mcL2:"Liftoff! Your satellite is flying!",
 mcO1:"It's in orbit! Catch the 5 data packets it sends.",mcODone:"You caught every message. Mission control is cheering!",
 mcF1:"Satellites can see the whole Earth at once.",mcF2:"A CubeSat can be as small as a milk carton.",mcF3:"Solar panels give satellites their power.",mcF4:"GPS finds you thanks to satellites like yours.",mcF5:"Your satellite just said hello to Earth!",
 mcCertT:"Certificate of Achievement",mcCertB:"built and launched a CubeSat with Najm",mcCertName:"Type your name",mcPrint:"Print",mcAgain:"Play again",mcDone:"Mission complete!"});
Object.assign(STR.ar,{
 mcTitle:"مهمة نجم",mcClose:"إغلاق",mcNext:"التالي",mcBack:"رجوع",mcStart:"ابدأ المهمة",
 mcIntro:"مرحبًا! أنا نجم. قمر صناعي صغير ينتظرك في الحظيرة. ساعدني في بنائه وتعليمه الكلام وإطلاقه والتقاط أولى رسائله من الفضاء!",
 mcB1:"أولًا الطاقة: اضغط على اللوح الشمسي.",mcB2:"أضف البطارية لتخزين الطاقة.",mcB3:"الآن العقل: حاسوب القمر.",mcB4:"آخر قطعة: الهوائي ليتكلم مع الأرض.",mcBDone:"إنه يعمل! قمرك المكعب جاهز.",
 mcP1:"اللوح الشمسي",mcP2:"البطارية",mcP3:"الحاسوب",mcP4:"الهوائي",
 mcC1:"رتّب كود الطيران بالترتيب الصحيح.",mcCHint:"يستيقظ أولًا، ثم يقول مرحبًا، ثم ينام.",mcCDone:"تم تحميل الكود! القمر يعرف ماذا يفعل.",
 mcL1:"كل شيء جاهز. اضغط الزر الأحمر الكبير!",mcL2:"انطلاق! قمرك يطير!",
 mcO1:"إنه في المدار! المس حزم البيانات الخمس التي يرسلها.",mcODone:"التقطت كل الرسائل. مركز التحكم يصفق لك!",
 mcF1:"الأقمار الصناعية ترى الأرض كلها مرة واحدة.",mcF2:"يمكن أن يكون القمر المكعب بحجم علبة حليب.",mcF3:"الألواح الشمسية تمنح القمر طاقته.",mcF4:"يحدد الـ GPS مكانك بفضل أقمار مثل قمرك.",mcF5:"قمرك قال للتو مرحبًا للأرض!",
 mcCertT:"شهادة إنجاز",mcCertB:"بنى قمرًا صناعيًا وأطلقه مع نجم",mcCertName:"اكتب اسمك",mcPrint:"اطبع",mcAgain:"العب مجددًا",mcDone:"اكتملت المهمة!"});
const S=()=>store.get(KEY,{step:0,name:""});
const save=s=>store.set(KEY,s);
let root=null,cur=0;
const NAJM="assets/najm-mascot.svg";
const najmLine=txt=>'<div class="mc-najm"><img src="'+NAJM+'" alt=""><p>'+txt+"</p></div>";
const dots=n=>[1,2,3,4,5].map(i=>'<i class="'+(i<n?"done":i===n?"on":"")+'"></i>').join("");
function open(){
  if(root)return;
  root=document.createElement("div");root.className="mc-overlay";
  root.innerHTML='<div class="mc-card" role="dialog" aria-modal="true" aria-label="'+t("mcTitle")+'">'+
   '<div class="mc-top"><h2>🛰 '+t("mcTitle")+"</h2><div class=\"mc-dots\">"+dots(0)+'</div><button type="button" class="mc-x" aria-label="'+t("mcClose")+'">✕</button></div>'+
   '<div class="mc-body"></div><div class="mc-foot"></div></div>';
  document.body.appendChild(root);document.body.classList.add("noscroll");
  $(".mc-x",root).addEventListener("click",close);
  root.addEventListener("click",e=>{if(e.target===root)close()});
  document.addEventListener("keydown",esc);
  const st=S();show(st.step>=5?5:0);
}
function esc(e){if(e.key==="Escape")close()}
function close(){if(!root)return;root.remove();root=null;document.body.classList.remove("noscroll");document.removeEventListener("keydown",esc)}
function foot(back,next){
  const f=$(".mc-foot",root);
  f.innerHTML=(back?'<button type="button" class="mc-btn ghost" id="mcBack">'+t("mcBack")+"</button>":"<span></span>")+
   (next?'<button type="button" class="mc-btn" id="mcNext">'+next+"</button>":"");
  if(back)$("#mcBack",f).addEventListener("click",()=>show(cur-1));
  return $("#mcNext",f);
}
function xp(n){try{window.__fun&&__fun.add(n)}catch(e){}}
function show(n){
  cur=n;const st=S();st.step=Math.max(st.step,n);save(st);
  $(".mc-dots",root).innerHTML=dots(Math.min(n,5));
  const b=$(".mc-body",root);
  if(n===0){
    b.innerHTML=najmLine(t("mcIntro"))+'<div class="mc-stage"><button type="button" class="mc-big" id="mcGo">'+t("mcStart")+"</button></div>";
    foot(false,"");$("#mcGo",b).addEventListener("click",()=>show(1));
  }else if(n===1)stepBuild(b);
  else if(n===2)stepCode(b);
  else if(n===3)stepLaunch(b);
  else if(n===4)stepOrbit(b);
  else stepCert(b);
}
/* ---- step 1: build ---- */
function stepBuild(b){
  const parts=[["panel","▤","#5ef0b8"],["battery","🔋","#ffd479"],["brain","🧠","#ac8bff"],["antenna","📡","#56e4ff"]];
  let i=0;
  b.innerHTML=najmLine(t("mcB1"))+'<div class="mc-stage"><div class="mc-build">'+
   '<div class="mc-sat"><svg viewBox="0 0 200 200" aria-hidden="true">'+
   '<rect x="75" y="70" width="50" height="60" rx="6" fill="#1b2a5a" stroke="#4c63b0" stroke-width="2"/>'+
   '<g class="mc-part" id="mcP0"><rect x="8" y="78" width="58" height="44" rx="4" fill="#0a2a4a" stroke="#5ef0b8" stroke-width="2"/><path d="M22 78v44M37 78v44M52 78v44" stroke="#5ef0b8"/><rect x="134" y="78" width="58" height="44" rx="4" fill="#0a2a4a" stroke="#5ef0b8" stroke-width="2"/><path d="M148 78v44M163 78v44M178 78v44" stroke="#5ef0b8"/></g>'+
   '<g class="mc-part" id="mcP1"><rect x="82" y="100" width="36" height="22" rx="3" fill="#3a3413" stroke="#ffd479" stroke-width="2"/><path d="M88 106h24" stroke="#ffd479"/></g>'+
   '<g class="mc-part" id="mcP2"><rect x="84" y="76" width="32" height="20" rx="3" fill="#241a44" stroke="#ac8bff" stroke-width="2"/><circle cx="100" cy="86" r="4" fill="#ac8bff"/></g>'+
   '<g class="mc-part" id="mcP3"><path d="M100 70V44M100 44l-14-12M100 44l14-12" stroke="#56e4ff" stroke-width="3" fill="none"/><circle cx="100" cy="44" r="5" fill="#56e4ff"/></g>'+
   '</svg></div><div class="mc-parts">'+
   parts.map((p,k)=>'<button type="button" class="mc-chip" data-k="'+k+'"><i>'+p[1]+"</i>"+t("mcP"+(k+1))+"</button>").join("")+"</div></div></div>";
  const nx=foot(true,t("mcNext"));nx.disabled=true;
  $$(".mc-chip",b).forEach(ch=>ch.addEventListener("click",()=>{
    if(+ch.dataset.k!==i){ch.classList.add("err");setTimeout(()=>ch.classList.remove("err"),450);return}
    ch.classList.add("used");$("#mcP"+i,b).classList.add("on");i++;xp(5);
    $(".mc-najm p",b).textContent=t(i<4?"mcB"+(i+1):"mcBDone");
    if(i===4){nx.disabled=false;nx.addEventListener("click",()=>show(2),{once:true})}
  }));
}
/* ---- step 2: code ---- */
function stepCode(b){
  const lines=["radio.on()","radio.send('hello')","radio.sleep()"];
  const order=[1,0,2];let i=0;
  b.innerHTML=najmLine(t("mcC1"))+'<div class="mc-stage"><div class="mc-code"><div class="mc-editor" id="mcEd"></div><div class="mc-chips">'+
   order.map(k=>'<button type="button" class="mc-cchip" data-k="'+k+'">'+lines[k]+"</button>").join("")+"</div></div></div>";
  const nx=foot(true,t("mcNext"));nx.disabled=true;
  $$(".mc-cchip",b).forEach(ch=>ch.addEventListener("click",()=>{
    if(+ch.dataset.k!==i){ch.classList.add("err");setTimeout(()=>ch.classList.remove("err"),450);$(".mc-najm p",b).textContent=t("mcCHint");return}
    ch.classList.add("used");
    $("#mcEd",b).insertAdjacentHTML("beforeend","<div><span class='ln'>"+(i+1)+"</span>"+lines[i]+"</div>");
    i++;xp(5);
    if(i===3){$(".mc-najm p",b).textContent=t("mcCDone");nx.disabled=false;nx.addEventListener("click",()=>show(3),{once:true})}
  }));
}
/* ---- step 3: launch ---- */
function stepLaunch(b){
  b.innerHTML=najmLine(t("mcL1"))+'<div class="mc-stage"><div class="mc-launch"><div class="mc-sky" id="mcSky"><span class="mc-rocket">🚀</span><span class="mc-flame">🔥</span></div>'+
   '<div class="mc-count" id="mcCount"></div><button type="button" class="mc-big" id="mcFire">LAUNCH</button></div></div>';
  foot(true,"");
  $("#mcFire",b).addEventListener("click",function(){
    this.disabled=true;const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
    const c=$("#mcCount",b);let n=3;
    if(RM){$("#mcSky",b).classList.add("go");done();return}
    const tick=()=>{c.textContent=n>0?n:t("mcL2");n--;
      if(n>=-1)setTimeout(tick,800);else{$("#mcSky",b).classList.add("go");done()}};
    tick();
    function done(){xp(10);$(".mc-najm p",b).textContent=t("mcL2");
      const f=$(".mc-foot",root);const nx=document.createElement("button");nx.type="button";nx.className="mc-btn";nx.textContent=t("mcNext");
      nx.addEventListener("click",()=>show(4),{once:true});f.appendChild(nx)}
  },{once:true});
}
/* ---- step 4: orbit ---- */
function stepOrbit(b){
  b.innerHTML=najmLine(t("mcO1"))+'<div class="mc-stage"><div class="mc-orbit"><div class="mc-space" id="mcSpace"><span class="mc-orbitsat">🛰</span></div>'+
   '<div class="mc-fact" id="mcFact"></div><div class="mc-count2" id="mcCnt">0 / 5</div></div></div>';
  const nx=foot(true,t("mcNext"));nx.disabled=true;
  const sp=$("#mcSpace",b);let got=0;
  function spawn(){
    if(got>=5||!document.body.contains(sp))return;
    const p=document.createElement("button");p.type="button";p.className="mc-pkt";p.textContent="✉";
    const x=8+Math.random()*80,y=10+Math.random()*70;
    p.style.left=x+"%";p.style.top=y+"%";p.setAttribute("aria-label","data packet");
    p.addEventListener("click",()=>{
      got++;xp(3);p.classList.add("got");
      p.style.setProperty("--dx",(sp.clientWidth/2-p.offsetLeft-12)+"px");
      p.style.setProperty("--dy",(sp.clientHeight/2-p.offsetTop-12)+"px");
      $("#mcCnt",b).textContent=got+" / 5";$("#mcFact",b).textContent=t("mcF"+got);
      if(got>=5){$(".mc-najm p",b).textContent=t("mcODone");nx.disabled=false;nx.addEventListener("click",()=>show(5),{once:true})}
      else setTimeout(spawn,700);
    },{once:true});
    sp.appendChild(p);
  }
  spawn();
}
/* ---- step 5: certificate ---- */
function stepCert(b){
  const st=S();const first=st.step<6;
  if(first){st.step=6;save(st);xp(25);try{window.__fun&&__fun.unlock("camp")}catch(e){}}
  const d=new Date(),date=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  b.innerHTML=najmLine(t("mcDone"))+'<div class="mc-stage" style="display:block"><div class="mc-cert"><div class="mc-cin">'+
   "<h3>"+t("mcCertT")+'</h3><img src="'+NAJM+'" alt="">'+
   '<input class="mc-cnamein" id="mcName" maxlength="24" placeholder="'+t("mcCertName")+'" value="'+(st.name||"").replace(/"/g,"&quot;")+'">'+
   "<p>"+t("mcCertB")+'</p><div class="mc-cbadges">🛰 🚀 ⭐</div><small>Nujoom Mission Lab · '+date+"</small></div></div></div>";
  foot(true,"");
  const f=$(".mc-foot",root);
  const pr=document.createElement("button");pr.type="button";pr.className="mc-btn";pr.textContent="🖨 "+t("mcPrint");
  pr.addEventListener("click",()=>window.print());f.appendChild(pr);
  const ag=document.createElement("button");ag.type="button";ag.className="mc-btn ghost";ag.textContent="↺ "+t("mcAgain");
  ag.addEventListener("click",()=>{const s=S();s.step=0;save(s);show(0)});f.appendChild(ag);
  $("#mcName",b).addEventListener("input",e=>{const s=S();s.name=e.target.value;save(s)});
}
window.njMission=open;
})();
