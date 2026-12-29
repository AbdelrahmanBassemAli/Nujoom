/* Najm for Mission Lab: mascot guide + presentation/navigation polish.
   Vanilla JS, no deps, no network calls. Additive: touches only .najm-* / .nj-* nodes. */
(function(){
"use strict";
/* ===== MASCOT NAME: edit these two lines only to rename ===== */
var NAME_AR="نجم";
var NAME_EN="Najm";

var LS_HELLO="najm-lab-hello-v1",LS_VISITS="najm-lab-visits",SS_HIDE="najm-lab-hidden";
var REDUCE=matchMedia("(prefers-reduced-motion:reduce)").matches;
function NIC(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
var IC_HOME=NIC('<circle cx="12" cy="12" r="9"/><path d="M15 9l-1.8 4.2L9 15l1.8-4.2z"/>');
var IC_BOT=NIC('<rect x="5" y="8" width="14" height="11" rx="3"/><circle cx="10" cy="13" r="1.4" fill="currentColor" stroke="none"/><circle cx="14" cy="13" r="1.4" fill="currentColor" stroke="none"/><path d="M12 8V5M12 5l2-2M9 19v2M15 19v2"/>');
var IC_SAT=NIC('<rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 12H4M4 9v6M15 12h5M20 9v6M12 9V5M12 5l2-2M12 15v4M12 19l-2 2"/>');
var IC_CHIP=NIC('<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 12h4M12 10v4M10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3"/>');
var IC_DISH=NIC('<path d="M4 14a9 9 0 009 9"/><path d="M4 10a13 13 0 0113 13"/><circle cx="5" cy="19" r="1.4" fill="currentColor" stroke="none"/>');
var IC_ROVER=NIC('<rect x="4" y="9" width="13" height="5" rx="1.5"/><path d="M17 9l3-4M20 5l1-1M6 14l-1 1.5M18 14l1 1.5"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="17.5" r="2.5"/>');
function isAr(){try{return LANG==="ar"}catch(e){return false}}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function el(t,c){var e=document.createElement(t);if(c)e.className=c;return e}
function $(s,r){return (r||document).querySelector(s)}

/* ---------------- presentation + navigation polish ---------------- */
var INTRO={
 home:{i:IC_HOME,ar:"كيف تستخدم معمل المهام؟",en:"How to use Mission Lab",
  steps:[["1","اختر مسارًا","Pick a track"],["2","تعلّم درسًا بعد درس ووضع علامة على ما أنهيته","Learn lesson by lesson, tick what's done"],["3","اختبر نفسك","Quiz yourself"],["✦","واجهتك صعوبة؟ اسأل نوفا","Stuck? Ask NOVA"]]},
 robotics:{i:IC_BOT,ar:"مسار الروبوتات",en:"Robotics track",
  steps:[["1","اضغط على أجزاء اللوحة","Tap the parts of the board"],["2","دروس بايثون درسًا بعد درس","Python lesson by lesson"],["3","اختبار قصير","A short quiz"]]},
 space:{i:IC_SAT,ar:"مسار المدارات والفضاء",en:"Orbits & Space track",
  steps:[["1","جرّب المحاكي","Play with the simulators"],["2","اقرأ المفاهيم","Read the concepts"],["3","اختبار سريع","Quick quiz"]]},
 ai:{i:IC_CHIP,ar:"مسار الذكاء الاصطناعي",en:"AI in Python track",
  steps:[["1","جرّب الديموهات الحية","Try the live demos"],["2","دروس خطوة خطوة","Lessons step by step"],["3","اختبار","Quiz"]]},
 cubesat:{i:IC_DISH,ar:"مسار تصميم الكيوبسات",en:"CubeSat Design track",
  steps:[["1","صمّم قمرك في المحاكي","Design your satellite in the sim"],["2","دروس من الهيكل للإطلاق","Lessons from frame to launch"],["3","اختبار","Quiz"]]},
 rover:{i:IC_ROVER,ar:"مسار المركبات الجوالة",en:"Planetary Rovers track",
  steps:[["1","قُد المركبة في المحاكي","Drive the rover in the sim"],["2","دروس من العجلات للقيادة الذاتية","Lessons from wheels to autonomy"],["3","اختبار","Quiz"]]}
};
var NEXT={
 robotics:{go:"space",ar:"التالي: المدارات والفضاء",en:"Next: Orbits & Space"},
 space:{go:"ai",ar:"التالي: الذكاء الاصطناعي",en:"Next: AI in Python"},
 ai:{go:"cubesat",ar:"التالي: تصميم الكيوبسات",en:"Next: CubeSat Design"},
 cubesat:{go:"rover",ar:"التالي: المركبات الجوالة",en:"Next: Planetary Rovers"},
 rover:{go:"home",ar:"رجوع للرئيسية",en:"Back to home"}
};
function decorate(){
 var area=null;try{area=curArea}catch(e){}
 if(!area)return;
 var root=document.getElementById("area-"+area);if(!root)return;
 var old=root.querySelectorAll("[data-nj]");for(var i=0;i<old.length;i++)old[i].remove();
 var d=INTRO[area];
 if(d){
  var c=el("div","nj-intro");c.setAttribute("data-nj","1");
  var ar=isAr();
  c.setAttribute("dir",ar?"rtl":"ltr");
  c.innerHTML='<div class="nj-ih"><span class="nj-ii" aria-hidden="true">'+d.i+'</span><b>'+(ar?d.ar:d.en)+'</b></div><ol>'
   +d.steps.map(function(s){return '<li><em>'+s[0]+'</em><span>'+(ar?s[1]:s[2])+'</span></li>'}).join("")+'</ol>';
  if(area==="home")root.appendChild(c);else root.insertBefore(c,root.firstChild);
 }
 var n=NEXT[area];
 if(n){
  var b=el("button","nj-next");b.type="button";b.setAttribute("data-nj","1");
  b.innerHTML='<span>'+(isAr()?n.ar:n.en)+'</span><i aria-hidden="true">'+(isAr()?"←":"→")+'</i>';
  b.addEventListener("click",function(){
   setArea(n.go);scrollTo({top:0,behavior:REDUCE?"auto":"smooth"});
  });
  root.appendChild(b);
 }
}
var lastArea=null;
function onArea(){
 var a=null;try{a=curArea}catch(e){}
 decorate();
 if(a!==lastArea){lastArea=a;scrollTo({top:0,behavior:REDUCE?"auto":"smooth"});
  if(a&&wrap&&!touring&&ready)reactArea(a)}
}
window.addEventListener("areachange",function(){setTimeout(onArea,30)});
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".lang button"))setTimeout(decorate,60)});

/* ---------------- character ---------------- */
var SVG=''
+'<svg viewBox="0 0 96 108" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
+'<defs>'
+'<linearGradient id="nj-shell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f5faff"/><stop offset=".38" stop-color="#c5d8f1"/><stop offset=".7" stop-color="#6882ae"/><stop offset="1" stop-color="#1b3158"/></linearGradient>'
+'<linearGradient id="nj-visor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#183651"/><stop offset=".45" stop-color="#071627"/><stop offset="1" stop-color="#020912"/></linearGradient>'
+'<linearGradient id="nj-jet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ef3ff" stop-opacity=".8"/><stop offset=".4" stop-color="#ae8bff" stop-opacity=".35"/><stop offset="1" stop-color="#ac8bff" stop-opacity="0"/></linearGradient>'
+'<radialGradient id="nj-aura"><stop offset="0" stop-color="#77deff" stop-opacity=".22"/><stop offset="1" stop-color="#77deff" stop-opacity="0"/></radialGradient>'
+'</defs>'
+'<ellipse cx="48" cy="103" rx="24" ry="5" fill="url(#nj-aura)"/>'
+'<g class="nj-float">'
/* hover flame */
+'<path class="nj-flame" d="M42 88 Q40 100 48 103 Q56 100 54 88 Z" fill="url(#nj-jet)"/>'
/* left arm (resting) */
+'<path d="M31 66 q-9 2 -10 12" fill="none" stroke="#7795bc" stroke-width="7" stroke-linecap="round"/>'
+'<path d="M31 66 q-9 2 -10 12" fill="none" stroke="#c5e0f4" stroke-width="3.5" stroke-linecap="round"/>'
+'<circle cx="21" cy="79" r="4.6" fill="url(#nj-shell)" stroke="#8bb7d5" stroke-width="1.4"/>'
/* right arm (raised, waves) */
+'<g class="nj-arm">'
+'<path d="M65 66 q9 -1 11 -10" fill="none" stroke="#7795bc" stroke-width="7" stroke-linecap="round"/>'
+'<path d="M65 66 q9 -1 11 -10" fill="none" stroke="#d0e9fb" stroke-width="3.5" stroke-linecap="round"/>'
+'<circle cx="77" cy="54" r="4.6" fill="url(#nj-shell)" stroke="#86a8d2" stroke-width="1.4"/>'
+'</g>'
/* body */
+'<rect x="29" y="62" width="38" height="27" rx="11" fill="url(#nj-shell)" stroke="#8fbee0" stroke-width="1.6"/>'
+'<circle cx="48" cy="75" r="6.5" fill="#07172e" stroke="#56e4ff" stroke-width="1.2"/>'
+'<ellipse cx="48" cy="75" rx="10" ry="3" transform="rotate(-30 48 75)" fill="none" stroke="#ac8bff" stroke-width="1"/>'
+'<circle cx="52" cy="71.5" r="1.1" fill="#8feeff"/>'
+'<circle cx="41" cy="84.5" r="1.3" fill="#ce1126"/>'
+'<circle cx="48" cy="84.5" r="1.3" fill="#ffffff"/>'
+'<circle cx="55" cy="84.5" r="1.3" fill="#e8a94d"/>'
/* antenna with gold light */
+'<path d="M48 15 V9" stroke="#95bce0" stroke-width="2.6" stroke-linecap="round"/>'
+'<circle cx="48" cy="6.8" r="3" fill="#ffd36b" stroke="#d9a94d" stroke-width="1"><animate attributeName="opacity" values="1;.35;1" dur="1.6s" repeatCount="indefinite"/></circle>'
/* ear pods */
+'<rect x="13" y="33" width="6.5" height="13" rx="3" fill="#1d3d60" stroke="#8499c4" stroke-width="1.2"/>'
+'<rect x="76.5" y="33" width="6.5" height="13" rx="3" fill="#1d3d60" stroke="#8499c4" stroke-width="1.2"/>'
/* head shell + visor */
+'<rect x="17" y="17" width="62" height="42" rx="15" fill="url(#nj-shell)" stroke="#a0d3ef" stroke-width="1.8"/>'
+'<path d="M23 22 h40 q8 0 10 5" fill="none" stroke="#f0fbff" stroke-width="2" stroke-opacity=".8" stroke-linecap="round"/>'
+'<rect x="23" y="23.5" width="50" height="31" rx="11.5" fill="url(#nj-visor)" stroke="#335b7c" stroke-width="1.5"/>'
+'<path d="M27 27 q21 -6 42 -2" fill="none" stroke="#6e9dbd" stroke-width="2.5" stroke-opacity=".25"/>'
/* face (follows the cursor) */
+'<g class="nj-head"><g class="nj-eyes">'
+'<rect class="nj-eye" x="31.5" y="31" width="8.5" height="11" rx="4.2" fill="#71edff"/>'
+'<rect class="nj-eye e2" x="56" y="31" width="8.5" height="11" rx="4.2" fill="#71edff"/>'
+'<circle cx="34.5" cy="34" r="1.3" fill="#e8ffff"/>'
+'<circle cx="59" cy="34" r="1.3" fill="#e8ffff"/>'
+'</g>'
+'<path d="M42 47.5 q6 4.5 12 0" fill="none" stroke="#71edff" stroke-width="2" stroke-linecap="round"/>'
+'</g>'
+'</g></svg>';


var STEPS=[
 ["home",".hero","أهلًا في معمل المهام! هنا تتعلم الروبوتات والفضاء والذكاء الاصطناعي دون أن تشعر أنك تذاكر… تقريبًا 😅","Welcome to Mission Lab: robotics, space and AI without feeling like homework. Almost."],
 ["home",".area-cards","ثلاثة مسارات: روبوتات، ومدارات، وذكاء اصطناعي. اختر ما تريده، وعلى كل مسار عداد يريك كم أنهيت.","Three tracks, each with a progress bar so you can watch yourself win."],
 ["home",".quick","هذه اختصارات سريعة: نوفا، ووضع الاستماع، واختبار. مثل زر الطوارئ لكن للمذاكرة.","Shortcuts to NOVA, listen mode and the quiz. The emergency buttons of studying."],
 ["robotics","#boards","هنا الأردوينو والراسبيري باي حقًا. اضغط على أي رقم وسيخبرك ماذا يفعل هذا الجزء. لا خطر من الكهرباء 😄","Real Arduino and Raspberry Pi boards. Tap any number to learn that part. No shock risk."],
 ["robotics","#quiz-robotics","بعد الدروس جرّب الاختبار. وسأشجعك إن أخطأت… وسأشجعك أكثر إن أصبت.","After the lessons, take the quiz. I cheer for wrong answers too."],
 ["space","#orbits","محاكي المدارات: غيّر الارتفاع وشاهد ماذا يفعل القمر الصناعي. جرّب أن تجعله يسقط… لعبة فقط طبعًا.","The orbit simulator: change the altitude and watch the satellite react. Try to crash it. It's only a game."],
 ["ai","#aiLessons","الذكاء الاصطناعي في بايثون: عروض حية ترى فيها النموذج يتعلم أمامك.","AI in Python: live demos where you watch a model learn in front of you."],
 ["ai","#teacher","وهذه نوفا، معلّمتنا. اسألها أي شيء بالعربية أو الإنجليزية، ولن تملّ منك.","And this is NOVA, the AI teacher. Ask in Arabic or English. She never gets tired of you."],
];
var JOKES=[
 ["لماذا لا يخاف الروبوت من الامتحان؟ لأن عنده نسخة احتياطية! 😎","Why isn't the robot scared of exams? It has a backup."],
 ["القمر الصناعي يدور طوال اليوم ولا يملّ. وأنت مللت بعد ربع ساعة؟","A satellite orbits all day and never complains. You've been here fifteen minutes."],
 ["هل يتخاصم الأردوينو والراسبيري؟ لا، واحد يفكّر والآخر يتذكّر 😎","Arduino thinks fast, Raspberry Pi remembers a lot. Teamwork."],
 ["خطأ في الشيفرة؟ هذا ليس bug ، هذه feature لم تُتعلَّم بعد 🐛","A bug in your code? It's a feature that hasn't finished learning."],
 ["قهوة ☕ + درس واحد + نجم يشجعك = معادلة النجاح","Coffee + one lesson + a cheering robot = the success formula."],
 ["أنا لا أنام، لكن تعال نذاكر قبل أن تنتهي البطارية 🔋","I never sleep. Let's study before my battery dies."],
 ["الجاذبية ليست مسؤولة عن تأجيلك المذاكرة… هذه إرادتك الحرة 😌","Gravity isn't why you're procrastinating. That's all you."]
];
var CHEER_DONE=[
 ["انتهى درس آخر! أنت تمضي كالصاروخ 🚀","Another lesson down. You're moving like a rocket."],
 ["أحسنت! واصل هكذا وستصبح أستاذ المدارات 🚀","Nice! Keep going and you'll be the orbit professor."],
 ["ممتاز! هذا هو التقدم 📈","That's what progress looks like."],
 ["ممتاز! استرح دقيقتين ثم أكمل 😄","Great. Rest two minutes, then continue."]
];
var CHEER_RIGHT=[["صح! 👏","Correct!"],["إصابة دقيقة 🎯","Right on target."],["إجابة نظيفة ✨","Clean answer."]];
var CONSOLE_WRONG=[["لا يهم، الخطأ يعلّم أكثر من الصواب 🙂","No stress, mistakes teach more than hits."],["قريبة! الإجابة الصحيحة مظلّلة، اعتبرها تمرينًا 💪","Close! The right one is highlighted. Free practice."]];

var wrap,bud,bub,pAr,pEn,btns,tourIdx=-1,touring=false,spotEl=null,idleT=null,hideT=null,ready=false,clicks=[],doneCount=0,lastToast=0;

function build(){
 wrap=el("div","najm-wrap");
 bud=el("button","najm-bud");bud.type="button";
 bud.setAttribute("aria-label",NAME_AR+" - "+NAME_EN+", "+(isAr()?"دليلك في معمل المهام":"your Mission Lab guide"));
 bud.innerHTML=SVG;
 bub=el("div","najm-bubble");bub.setAttribute("role","status");bub.setAttribute("aria-live","polite");
 var nm=el("p","name");nm.textContent=NAME_AR+" · "+NAME_EN;bub.appendChild(nm);
 pAr=el("p","ar");pEn=el("p","en");btns=el("div","najm-btns");
 bub.appendChild(pAr);bub.appendChild(pEn);bub.appendChild(btns);
 wrap.appendChild(bub);wrap.appendChild(bud);document.body.appendChild(wrap);

 bud.addEventListener("click",function(){
  var now=Date.now();clicks=clicks.filter(function(t){return now-t<1800});clicks.push(now);
  if(clicks.length>=5){clicks=[];dizzy();return}
  if(touring)return;
  bub.classList.contains("on")?hideBubble():menu();
 });
 document.addEventListener("keydown",function(e){if(e.key==="Escape"){touring?endTour():hideBubble()}});
 if(!REDUCE){
  document.addEventListener("pointermove",function(e){
   var r=bud.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
   var dx=Math.max(-1,Math.min(1,(e.clientX-cx)/260)),dy=Math.max(-1,Math.min(1,(e.clientY-cy)/200));
   var h=bud.querySelector(".nj-head");if(h)h.style.transform="translate("+(dx*1.6)+"px,"+(dy*1.2)+"px)";
  },{passive:true});
 }
 /* easter egg: type "najm" (not inside inputs) */
 var buf="";
 document.addEventListener("keydown",function(e){
  var t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable))return;
  if(e.key&&e.key.length===1){buf=(buf+e.key.toLowerCase()).slice(-4);if(buf==="najm"){buf="";wave();confetti();toast("هل ناديتني؟ أنا هنا! 😄","Someone called?")}}
 });
 setTimeout(wave,600);
 watch();
}
function wave(){wrap.dataset.wave="1";setTimeout(function(){delete wrap.dataset.wave},3200)}
function dizzy(){
 if(touring)return;
 bud.classList.add("nj-spin");setTimeout(function(){bud.classList.remove("nj-spin")},1300);
 toast(pick([["أشعر بالدوار! رفقًا بي 😵","Easy! I'm dizzy."],["يكفي، أنا لست دولاب ملاهي 🎡","Okay okay, I'm not a theme park ride."]]));
}
function hideBubble(){clearTimeout(hideT);if(!bub)return;bub.classList.remove("on")}
/* never leave a stale-language bubble on screen after switching language */
new MutationObserver(function(){hideBubble()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir"]});
var BTN_EN={"هيا بنا 🚀":"Let's go 🚀","جولة سريعة 🚀":"Quick tour 🚀","نكتة 😄":"Joke 😄","من أنت؟":"Who are you?","اختفي 👋":"Hide 👋","نكتة أخرى 😄":"Another joke 😄","يكفي 👍":"Enough 👍","جولة 🚀":"Tour 🚀","تمام 👍":"OK 👍","تمّ ✨":"Done ✨","إنهاء الجولة":"Stop tour","تمام 👌":"OK 👌","← عُد":"Back","هيا نذاكر 💪":"Let's study 💪"};
function lbl(t){
 if(t.indexOf(" / ")>0){var p=t.split(" / ");return isAr()?p[0]:p[p.length-1]}
 if(isAr())return t;
 if(BTN_EN[t])return BTN_EN[t];
 var m=/^التالي \((\d+)\/(\d+)\)$/.exec(t);if(m)return "Next ("+m[1]+"/"+m[2]+")";
 return t;
}
function show(ar,en,list){
 clearTimeout(hideT);
 /* one language at a time: follows the site's EN / AR toggle */
 var A=isAr();
 pAr.textContent=ar;pEn.textContent=en;pAr.hidden=!A;pEn.hidden=A;
 if(A){pAr.style.cssText="";}else{pEn.style.cssText="color:#e6eeff;font-size:14px;font-weight:700;margin:0";}
 var nmEl=bub.querySelector(".name");if(nmEl)nmEl.textContent=A?NAME_AR:NAME_EN;
 btns.innerHTML="";
 list.forEach(function(b){var x=el("button",b[2]?"ghost":"");x.type="button";x.textContent=lbl(b[0]).replace(/[\u2190-\u2BFF\u{1F000}-\u{1FAFF}\uFE0F\u200D]/gu,"").replace(/\s+$/,"");x.addEventListener("click",b[1]);btns.appendChild(x)});
 bub.classList.add("on");
}
/* short, self-dismissing reaction (never interrupts a tour or an open menu) */
function toast(ar,en,force){
 if(!ready||touring)return;
 if(arguments.length===1&&Array.isArray(ar)){en=ar[1];ar=ar[0]}
 if(!force&&bub.classList.contains("on")&&btns.children.length)return;
 show(ar,en,[]);hideT=setTimeout(hideBubble,5200);
}
function react(list,gap){
 var now=Date.now();if(now-lastToast<(gap||6000))return;lastToast=now;toast(pick(list));
}

function greet(){
 show("أهلًا بك في معمل المهام! أنا "+NAME_AR+"، دليلك هنا. أشرح لك الأقسام في دقيقة ثم تذاكر وأنت فاهم كل شيء. هيا؟",
  "Welcome to Mission Lab! I'm "+NAME_EN+". One-minute tour of how everything works, then you study knowing where things are. Ready?",
  [["هيا بنا 🚀",startTour],["لاحقًا / Later",function(){hideBubble();idleNudge()},true]]);
 hideT=setTimeout(hideBubble,12000);
}
window.najmToast=function(ar,en){try{toast(ar,en)}catch(e){}};
function menu(){
 show("ماذا تحب أن أفعل لك؟","What can I do for you?",
  [["جولة سريعة 🚀",startTour],["نكتة 😄",joke,true],["من أنت؟",who,true],["اختفي 👋",bye,true]]);
}
function joke(){var j=pick(JOKES);show(j[0],j[1],[["نكتة أخرى 😄",joke],["يكفي 👍",hideBubble,true]])}
function who(){
 show("أنا "+NAME_AR+"، روبوت صغير يسكن في معمل المهام. أشرح لك الأقسام وأشجعك وأنت تذاكر.","I'm "+NAME_EN+", a small robot who lives in Mission Lab. I explain sections and cheer you on.",
  [["جولة 🚀",startTour],["تمام 👍",hideBubble,true]]);
}
function bye(){hideBubble();sessionStorage.setItem(SS_HIDE,"1");setTimeout(function(){wrap.dataset.hidden="1"},250)}

function visible(e){return e&&e.getClientRects().length>0}
function spot(a,sel){
 if(spotEl)spotEl.classList.remove("najm-spot");spotEl=null;
 try{setArea(a,true)}catch(e){}
 setTimeout(function(){
  var e=null,s=sel.split(",");
  for(var i=0;i<s.length&&!e;i++){var c=$(s[i].trim());if(visible(c))e=c}
  if(!e)return;
  spotEl=e;e.classList.add("najm-spot");
  e.scrollIntoView({behavior:REDUCE?"auto":"smooth",block:"center"});
 },REDUCE?30:260);
}
function step(i){
 tourIdx=i;var s=STEPS[i];
 spot(s[0],s[1]);
 setTimeout(function(){
  var last=i===STEPS.length-1;
  var back=i>0?[["← عُد",function(){step(i-1)},true]]:[];
  show(s[2],s[3],last
   ?[["تمّ ✨",endTour]].concat(back)
   :[["التالي ("+(i+1)+"/"+STEPS.length+")",function(){if(tourIdx===i)step(i+1)}]].concat(back,[["إنهاء الجولة",endTour,true]]));
 },REDUCE?80:820);
}
function startTour(){touring=true;step(0)}
function endTour(){
 touring=false;
 if(spotEl)spotEl.classList.remove("najm-spot");spotEl=null;
 try{setArea("home");scrollTo({top:0,behavior:REDUCE?"auto":"smooth"})}catch(e){}
 confetti();
 show("هكذا عرفت كل شيء! اضغط عليّ في أي وقت إن تهت أو أردت نكتة.","That's the full tour! Tap me anytime if you get lost or need a joke.",
  [["هيا نذاكر 💪",function(){hideBubble();idleNudge()}]]);
 hideT=setTimeout(hideBubble,9000);
}

function confetti(){
 if(REDUCE)return;
 var c=el("canvas");c.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:70";
 c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);
 var x=c.getContext("2d"),cols=["#ce1126","#e8a94d","#56e4ff","#ffffff","#7dffb0","#ac8bff"],ps=[],t0=performance.now();
 var ox=innerWidth-56,oy=innerHeight-110;
 for(var i=0;i<90;i++)ps.push({x:ox+(Math.random()-.5)*90,y:oy,vx:(Math.random()-.8)*9,vy:-Math.random()*11-4,g:.22,r:Math.random()*4+2,c:cols[i%6],a:Math.random()*6.28,va:(Math.random()-.5)*.3});
 (function fr(t){
  x.clearRect(0,0,c.width,c.height);
  ps.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.a+=p.va;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r,-p.r/2,p.r*2,p.r);x.restore()});
  if(t-t0<1900)requestAnimationFrame(fr);else c.remove();
 })(t0);
}

/* ---------------- playful reactions to what the visitor does ---------------- */
var AREA_LINES={
 robotics:["الروبوتات! أجمل قسم… رأيي أنا طبعاً 🤖","Robotics! Best section. Totally unbiased opinion."],
 space:["مدارات! اربط الحزام جيدًا 🛰","Orbits! Buckle up."],
 ai:["الذكاء الاصطناعي… أي سأعلّمك كيف تتعلم الآلة 🧠","AI: teaching machines to learn. Meta, I know."],
 cubesat:["كيوبسات! قمر صناعي في علبة أحذية 📡","CubeSats! A satellite in a shoebox."],
 rover:["المركبات الجوالة! هيا نقود على المريخ 🚙","Rovers! Let's go for a drive on Mars."]
};
function reactArea(a){
 if(AREA_LINES[a]&&Math.random()<.45)react([AREA_LINES[a]],9000);
}
function watch(){
 document.addEventListener("click",function(e){
  var t=e.target;if(!t||!t.closest)return;
  var d=t.closest(".l-done");
  if(d){setTimeout(function(){
   if(!d.classList.contains("on"))return;
   doneCount++;
   if(doneCount%5===0){wave();confetti();toast("خمسة دروس! أنت رائع 🔥 استرح قليلًا","Five lessons! Beast mode.",true)}
   else react(CHEER_DONE,2500);
  },120);return}
  var o=t.closest(".q-opts button");
  if(o){setTimeout(function(){
   if(o.classList.contains("right"))react(CHEER_RIGHT,5000);
   else if(o.classList.contains("wrong")&&Math.random()<.7)react(CONSOLE_WRONG,5000);
  },160)}
 },true);
 /* quiz finished */
 new MutationObserver(function(ms){
  ms.forEach(function(m){m.addedNodes.forEach(function(n){
   if(n.nodeType!==1)return;
   var q=n.matches&&n.matches(".q-end")?n:(n.querySelector&&n.querySelector(".q-end"));
   if(!q)return;
   var s=parseInt((q.querySelector(".q-score")||{}).textContent,10),tot=5;
   if(isNaN(s))return;
   var r=s>=tot?[["علامة كاملة! 🏆 وبهذا تستطيع أن تعلّمني أنا","Perfect score! You could teach me."],true]
    :s>=4?[["تقريباً كاملة! عمل رائع 👏","Almost perfect! Strong work."],true]
    :s>=3?[["جيد! جولة أخرى وتصبح 5 من 5 💪","Solid! One more round for a perfect score."],false]
    :[["لا مشكلة! ارجع إلى الدروس وجرّب مرة أخرى، أنا أصدّقك 👍","No problem. Revisit the lessons and retry. I believe in you."],false];
   if(r[1]){wave();confetti()}
   toast(r[0][0],r[0][1],true);
  })});
 }).observe(document.body,{childList:true,subtree:true});
 /* NOVA opener get a quick wink */
 var ps={navNova:["نوفا جاهزة لمساعدتك ✦","NOVA is ready to help ✦"]};
 Object.keys(ps).forEach(function(id){var b=document.getElementById(id);if(b)b.addEventListener("click",function(){setTimeout(function(){react([ps[id]],3000)},700)})});
}

function idleNudge(){
 clearTimeout(idleT);
 idleT=setTimeout(function(){
  if(touring||bub.classList.contains("on"))return;
  try{if(sessionStorage.getItem("nj_nudged"))return;
   var vs=document.querySelectorAll("video");for(var i=0;i<vs.length;i++){var v=vs[i];if(!v.paused&&!v.ended)return;var r=v.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight&&v.currentTime>0&&!v.ended)return}
   sessionStorage.setItem("nj_nudged","1")}catch(e){}
  var j=pick(JOKES);
  show(j[0],j[1],[["نكتة أخرى 😄",joke],["تمام 👌",hideBubble,true]]);
 },60000);
}

function init(){
 if(sessionStorage.getItem(SS_HIDE))return;
 build();ready=true;
 var v=0;try{v=parseInt(localStorage.getItem(LS_VISITS)||"0",10)||0;localStorage.setItem(LS_VISITS,String(v+1))}catch(e){}
 decorate();lastArea=(typeof curArea!=="undefined")?curArea:null;
 if(!localStorage.getItem(LS_HELLO)){
  localStorage.setItem(LS_HELLO,"1");try{localStorage.setItem("najm-lab-last",String(Date.now()))}catch(e){}setTimeout(greet,1800);
 }else{
  var h=new Date().getHours();var now=Date.now(),lastV=0;try{lastV=parseInt(localStorage.getItem("najm-lab-last")||"0",10)||0;localStorage.setItem("najm-lab-last",String(now))}catch(e){}
  var away=lastV&&now-lastV>6*3600*1000;
  if(h>=0&&h<5)setTimeout(function(){toast("ما زلت مستيقظًا؟ الفضاء لن يهرب، لكن خذ استراحة 😴","Still up? Space isn't going anywhere.")},2200);
  else if(away)setTimeout(function(){toast("أهلًا مجددًا! من أين نكمل؟ 😄","Welcome back! Where do we continue?")},2200);
  idleNudge();
 }
}
if(document.readyState==="complete")setTimeout(init,50);else window.addEventListener("load",function(){setTimeout(init,50)});
})();
