"use strict";
/* Planetary Rovers track: lessons + a drive sim with signal delay and AutoNav.
   Zero dependencies, offline-first, same patterns as cubesat.js / space.js. */
(function(){
if(typeof document==="undefined")return;

Object.assign(STR.en,{
  areaRover:"Planetary Rovers",
  areaDescRover:"Drive robots on other worlds: mobility, sensors, navigation and autonomy.",
  rvSimTitle:"Drive a Mars rover",
  rvSimHint:"Hold the buttons (or arrow keys) to drive to the flag. Add signal delay to feel why joysticks fail at Mars, or flip AutoNav on and let the rover drive itself.",
  rvFwd:"▲ Forward",rvBack:"▼ Reverse",rvLeft:"◀ Left",rvRight:"▶ Right",
  rvDelay:"Signal delay",rvAuto:"AutoNav",rvOn:"ON",rvOff:"OFF",
  rvSpeed:"Speed",rvPower:"Power draw",rvBatt:"Battery",rvDist:"Distance",
  rvBlocked:"Blocked by a rock! Reverse or steer around it.",
  rvArrived:"Reached the flag. That is one sol's drive done ✓",
  rvLowBatt:"Battery empty. Park and let the solar panels work.",
  rvNote:"Real one-way light time to Mars is 3 to 22 minutes; this slider compresses it to seconds. Rough ground costs more power than smooth ground.",
  rvLessonsTitle:"Rover lessons"});
Object.assign(STR.ar,{
  areaRover:"عربات الكواكب",
  areaDescRover:"سوق روبوتات على عوالم تانية: الحركة، الحساسات، الملاحة والقيادة الذاتية.",
  rvSimTitle:"سوق روفر على المريخ",
  rvSimHint:"دوس مطوّلًا على الأزرار (أو أسهم الكيبورد) عشان توصل للعلَم. زوّد تأخير الإشارة عشان تحس ليه التحكم المباشر مستحيل من الأرض، أو شغّل AutoNav وسيب الروفر يسوق لوحده.",
  rvFwd:"▲ قدّام",rvBack:"▼ ورا",rvLeft:"◀ شمال",rvRight:"▶ يمين",
  rvDelay:"تأخير الإشارة",rvAuto:"القيادة الذاتية",rvOn:"شغالة",rvOff:"مقفولة",
  rvSpeed:"السرعة",rvPower:"استهلاك الطاقة",rvBatt:"البطارية",rvDist:"المسافة",
  rvBlocked:"اتحبست عند صخرة! ارجع ورا أو لفّ حواليها.",
  rvArrived:"وصلت للعلَم. كده مشوار يوم مريخي كامل خلص ✓",
  rvLowBatt:"البطارية خلصت. اركن وسيب الألواح الشمسية تشتغل.",
  rvNote:"زمن وصول الإشارة للمريخ في اتجاه واحد من 3 لـ 22 دقيقة؛ السلايدر ده بيضغطها لثواني. والأرض الوعرة بتكلف طاقة أكتر من الأرض الملسة.",
  rvLessonsTitle:"دروس الروفرز"});

const RVL=[
{en:{title:"Why send rovers?",tag:"robots as explorers",body:"A rover is a robot geologist that goes where people cannot. Sojourner proved the idea in 1997 with a robot the size of a microwave; Spirit and Opportunity turned months-long missions into years; Curiosity and Perseverance carry whole laboratories. The region joined the story too: the UAE's Rashid rover, built in Dubai, flew to the Moon in 2022. Rovers extend our hands and eyes across hundreds of millions of kilometres."},
 ar:{title:"ليه نبعت روفرز؟",tag:"روبوتات مستكشفة",body:"الروفر هو جيولوجي آلي بيروح الأماكن اللي البشر مش قادرين يوصلوها. سوجورنر أثبت الفكرة سنة 1997 بروبوت في حجم المايكروويف؛ سبيريت وأوبورتيونيتي حوّلوا مهمات شهور لسنين؛ كيوريوسيتي وبرسيفيرانس شايلين معامل كاملة. والمنطقة دخلت الحكاية كمان: روفر راشد الإماراتي، اللي اتبنى في دبي، طار للقمر سنة 2022. الروفرز بتوصّل إيدينا وعيوننا لمئات الملايين من الكيلومترات."}},
{en:{title:"Mobility: wheels, tracks or legs?",tag:"moving on alien ground",body:"Every successful Mars rover drives on wheels: they are simple, efficient and steerable. Tracks spread weight better but add mass and jam with sand; legs can climb almost anything but are complex and slow. Wheel design itself is mission-critical: Curiosity's thin aluminium wheels were torn by sharp rocks, so Perseverance carries narrower, tougher ones with curved treads."},
 ar:{title:"الحركة: عجلات ولا جنازير ولا أرجل؟",tag:"الحركة على أرض فضائية",body:"كل روفر ناجح على المريخ بيمشي على عجلات: بسيطة وكفؤة وبتتوجّه بسهولة. الجنازير بتوزّع الوزن أحسن بس بتزوّد الكتلة والرمل بيحرقها؛ والأرجل بتقدر تطلّع أي حاجة تقريبًا بس معقدة وبطيئة. تصميم العجلة نفسه حاسم: عجلات كيوريوسيتي الألومونيوم الرفيعة اتخرمت من الصخور الحادة، فبرسيفيرانس شايل عجلات أضيق وأقوى بنقشة محنية."}},
{en:{title:"The rocker-bogie suspension",tag:"six wheels, all touching",body:"Mars rovers hang their six wheels on a rocker-bogie: two linked arms that pivot freely, so the body stays level while each wheel climbs over rocks as tall as the wheel itself. There are no springs or axles to break. The same passive geometry, invented at JPL, carried Sojourner, Spirit, Opportunity, Curiosity and Perseverance over ground no one had ever seen."},
 ar:{title:"نظام التعليق روكر-بوجي",tag:"6 عجلات، كلها لازقة",body:"روفرز المريخ معلّقة عجلاتها الستة على روكر-بوجي: ذراعين متوصلين بيلفوا بحرية، فجسم الروفر يفضل مستوي وكل عجلة بتطلّع صخور في حجمها. مفيش سوست ولا محاور تتكسر. نفس الهندسة السلبية دي، اللي اتعملت في JPL، شالت سوجورنر وسبيريت وأوبورتيونيتي وكيوريوسيتي وبرسيفيرانس فوق أرض محدش شافها قبل كده."}},
{en:{title:"Power on another world",tag:"solar vs nuclear",body:"Solar panels are light and proven, but Mars sunlight is half as strong as Earth's, nights are dark, and dust settles on the panels: a planet-wide storm ended Opportunity after 15 years. The alternative is an RTG, a nuclear battery whose heat from plutonium decay gives steady power day and night for decades, which is why Curiosity and Perseverance ignore dust seasons entirely."},
 ar:{title:"الطاقة على عالم تاني",tag:"شمسي ولا نووي",body:"الألواح الشمسية خفيفة ومجربة، بس شمس المريخ نص قوة شمس الأرض، والليل ضلمة، والتراب بيتجمّع على الألواح: عاصفة غبارية غطّت الكوكب خلّصت على أوبورتيونيتي بعد 15 سنة. البديل هو الـRTG، بطارية نووية حرارة البلوتونيوم فيها بتدي طاقة ثابتة ليل نهار لعقود، وعشان كده كيوريوسيتي وبرسيفيرانس مش فارقة معاهم مواسم التراب أصلًا."}},
{en:{title:"Rover senses",tag:"eyes, ears and balance",body:"Navigation cameras sit on a mast like two eyes, giving stereo depth; hazard cameras at the corners watch the wheels; an IMU feels tilt and acceleration; and every wheel motor counts its own turns. Each sense is partial and noisy: cameras cannot see in the dark, odometry slips in sand, and the IMU drifts. Autonomy starts by admitting no single sensor can be trusted alone."},
 ar:{title:"حواس الروفر",tag:"عيون وإزن واتزان",body:"كاميرات الملاحة واقفة على سارية زي عينين، بتدي عمق ستيريو؛ كاميرات الخطر في الزوايا بتراقب العجلات؛ الـIMU بيحس بالميل والتسارع؛ وكل موتور عجلة بيعدّ لفاته. كل حساس بيشوف جزء وبيهوش: الكاميرات عمية في الضلمة، عدّاد العجلات بيتزلق في الرمل، والـIMU بينحرف. القيادة الذاتية بتبدأ من الاعتراف إن مفيش حساس واحد يتصدق لوحده."}},
{en:{title:"Knowing where you are",tag:"odometry and its lies",body:"Without GPS, a rover dead-reckons: it counts wheel turns and integrates IMU readings to guess its position. Wheels slip on loose sand, so the guess drifts, sometimes by ten percent of the distance driven. Visual odometry fixes it: the rover tracks how rocks move between stereo images and measures its real motion. Combining the two keeps the error near one percent."},
 ar:{title:"تعرف مكانك إزاي",tag:"عدّ المسافة وكدبه",body:"من غير GPS، الروفر بيقدّر مكانه: بيعدّ لفات العجلات ويجمع قراءات الـIMU. بس العجلات بتتزلق في الرمل السايح، فالتقدير بينحرف، أحيانًا عشرة في المية من المسافة. الملاحة البصرية بتصلح ده: الروفر بيتتبع إزاي الصخور بتتحرك بين الصور الستيريو وبيقيس حركته الحقيقية. دمج الاتنين بيخلي الخطأ قريب من واحد في المية."}},
{en:{title:"SLAM: mapping while moving",tag:"map and place at once",body:"SLAM, simultaneous localization and mapping, solves a chicken-and-egg problem: you need a map to know where you are, and you need to know where you are to build a map. The rover carries a growing map of landmarks and, every step, refines both the map and its own pose so the estimates stay consistent. The same idea runs robot vacuums and warehouse robots on Earth."},
 ar:{title:"SLAM: ارسم الخريطة وإنت ماشي",tag:"الخريطة والمكان مع بعض",body:"SLAM بيحل مشكلة الفرخة والبيضة: محتاج خريطة عشان تعرف مكانك، ومحتاج تعرف مكانك عشان ترسم الخريطة. الروفر شايل خريطة بتكبر من المعالم، وكل خطوة بيحسّن الخريطة ومكانه مع بعض عشان التقديرات تفضل متسقة. نفس الفكرة شغالة في مكانس الروبوت وروبوتات المخازن على الأرض."}},
{en:{title:"Teleop vs autonomy",tag:"the light-time problem",body:"Signals to Mars take 3 to 22 minutes one way, so joystick driving is impossible: by the time you see the rock, the rover hit it long ago. Instead the ground team sends one command sequence per sol, and the rover executes it alone. AutoNav goes further: the rover takes images, finds hazards, and steers around them by itself, driving several times faster than blind obedience allows."},
 ar:{title:"التحكم المباشر ضد القيادة الذاتية",tag:"مشكلة زمن الإشارة",body:"الإشارة للمريخ بتاخد من 3 لـ 22 دقيقة في الاتجاه الواحد، فالتحكم بالعصا مستحيل: لما تشوف الصخرة يكون الروفر خبط فيها من زمان. عشان كده فريق الأرض بيبعت سلسلة أوامر واحدة في اليوم المريخي، والروفر بينفذها لوحده. وAutoNav بيروح أبعد: الروفر بيصوّر ويلاقي المخاطر ويلفّ حواليها بنفسه، فيسوق أسرع كام مرة من الطاعة العمياء."}},
{en:{title:"How a drive actually happens",tag:"a sol's choreography",body:"A drive starts on Earth: planners look at yesterday's images, pick a goal, and simulate the route. The sequence goes up in the morning; the rover checks each step, drives with its hazard cameras watching, and sends home the results in the evening. Every metre is rehearsed. When the terrain is safe, AutoNav takes over and the rover covers ground the planners never saw in detail."},
 ar:{title:"المشوار بيحصل إزاي فعليًا",tag:"مصمم رقصة اليوم المريخي",body:"أي مشوار بيبدأ على الأرض: المخططين بيبصوا على صور إمبارح، بيختاروا الهدف، وبيعملوا محاكاة للطريق. سلسلة الأوامر بتطلع الصبح؛ الروفر بيراجع كل خطوة، بيسوق وكاميرات الخطر مراقبة، وبيبعت النتايج بالليل. كل متر متتمرن عليه. ولما الأرض آمنة، AutoNav بيتولّى والروفر بيغطي مسافات المخططين مشافوهاش بالتفصيل."}},
{en:{title:"Science tools and samples",tag:"why we came",body:"Driving is only the commute. The arm carries a drill and spectrometers that read a rock's chemistry; Perseverance seals the best cores in titanium tubes and caches them for a future mission to fly back to Earth, the first leg of a sample return. Every instrument choice is a trade against mass, power and the one thing that never refills: time on the clock of the mission."},
 ar:{title:"أدوات العلم والعينات",tag:"إحنا جايين ليه أصلًا",body:"السوق مجرد مواصلات. الذراع شايلة دريل وأجهزة طيف بتقرا كيمياء الصخر؛ وبرسيفيرانس بيختم أحسن العينات في أنابيب تيتانيوم ويخزنها لمهمة جاية تاخدهم ترجعهم الأرض، أول خطوة في استرجاع العينات. كل اختيار جهاز مقايضة مع الكتلة والطاقة والحاجة اللي مش بتتعوّض أبدًا: وقت المهمة."}}
];

if(typeof QUIZ!=="undefined")QUIZ.rover=[
{en:{q:"Why can't you drive a Mars rover live with a joystick?",o:["Signals take 3 to 22 minutes one way","The rover has no antenna","Joysticks break in the cold","Mars has no internet"]},ar:{q:"ليه مينفعش تسوق روفر المريخ مباشر بعصا تحكم؟",o:["الإشارة بتاخد من 3 لـ 22 دقيقة في الاتجاه الواحد","الروفر مفيهوش هوائي","عصا التحكم بتتكسر من البرد","المريخ مفيهوش إنترنت"]},a:0},
{en:{q:"What does the rocker-bogie suspension do?",o:["Charges the battery","Keeps all six wheels on the ground over rocks","Steers the antenna","Folds the rover for launch"]},ar:{q:"نظام روكر-بوجي بيعمل إيه؟",o:["بيشحن البطارية","بيخلي العجلات الستة لازقة في الأرض فوق الصخور","بيوجّه الهوائي","بيطوّي الروفر للإطلاق"]},a:1},
{en:{q:"What finally ended the solar-powered Opportunity rover?",o:["A software bug","A planet-wide dust storm covered its panels","Its wheels fell off","It ran out of fuel"]},ar:{q:"إيه اللي خلّص على روفر أوبورتيونيتي الشمسي؟",o:["بوج في السوفتوير","عاصفة ترابية غطّت الكوكب وغطّت ألواحه","عجلاته وقعت","وقوده خلص"]},a:1},
{en:{q:"SLAM means the rover…",o:["Sleeps at night","Builds a map and locates itself in it at the same time","Lands safely","Transmits faster"]},ar:{q:"SLAM معناها إن الروفر…",o:["بينام بالليل","بيرسم خريطة ويحدد مكانه فيها في نفس الوقت","بيهبط بأمان","بيبعت أسرع"]},a:1},
{en:{q:"Visual odometry estimates motion by…",o:["Counting wheel turns","Tracking how features move between camera images","Listening to echoes","Reading GPS"]},ar:{q:"الملاحة البصرية بتقدّر الحركة عن طريق…",o:["عدّ لفات العجلات","تتبع إزاي المعالم بتتحرك بين صور الكاميرا","سماع الصدى","قراءة الـGPS"]},a:1}];

window.RVL=RVL;

/* ---------- drive sim ---------- */
const W=460,H=300;
const RS={x:60,y:H-60,h:-0.6,v:0,turn:0,batt:100,dist:0,auto:false,delay:0,msg:""};
const KEYS={F:0,B:0,L:0,R:0};           /* live inputs after delay */
let queue=[],rocks=[],flag={x:W-55,y:55},raf=0,last=0;
function rough(x,y){return 0.5+0.5*Math.sin(x*0.05)*Math.cos(y*0.043)}
function mkRocks(){
  rocks=[];let s=7;
  const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};
  for(let i=0;i<11;i++){
    const x=90+rnd()*(W-160),y=50+rnd()*(H-110),r=8+rnd()*10;
    if(Math.hypot(x-RS.x,y-RS.y)<55||Math.hypot(x-flag.x,y-flag.y)<55){i--;continue}
    rocks.push({x,y,r});
  }
}
function queueCmd(act,on){
  queue.push({t:performance.now()+RS.delay*1000,act,on});
}
function step(dt,now){
  while(queue.length&&queue[0].t<=now){const c=queue.shift();KEYS[c.act]=c.on?1:0}
  if(RS.auto){
    /* onboard autonomy: head for the flag, steer around rocks */
    let want=Math.atan2(flag.y-RS.y,flag.x-RS.x);
    const ahead={x:RS.x+Math.cos(RS.h)*70,y:RS.y+Math.sin(RS.h)*70};
    const rk=rocks.find(r=>Math.hypot(ahead.x-r.x,ahead.y-r.y)<r.r+22);
    if(rk)want=Math.atan2(RS.y-rk.y,RS.x-rk.x);
    let d=want-RS.h;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
    KEYS.L=d<-0.12?1:0;KEYS.R=d>0.12?1:0;
    KEYS.F=Math.abs(d)<1.1?1:0;KEYS.B=0;
    if(Math.hypot(flag.x-RS.x,flag.y-RS.y)<24){RS.auto=false;KEYS.F=0;RS.msg="rvArrived"}
  }
  const tFwd=KEYS.F?1:KEYS.B?-0.5:0;
  const dead=RS.batt<=0;
  const target=dead?0:tFwd*42;
  RS.v+=(target-RS.v)*Math.min(1,dt*4);
  RS.turn=KEYS.L?-1:KEYS.R?1:0;
  if(Math.abs(RS.v)>1)RS.h+=RS.turn*1.9*dt*Math.sign(RS.v);
  const nx=RS.x+Math.cos(RS.h)*RS.v*dt,ny=RS.y+Math.sin(RS.h)*RS.v*dt;
  let blocked=false;
  for(const r of rocks){if(Math.hypot(nx-r.x,ny-r.y)<r.r+11){blocked=true;break}}
  if(blocked){
    if(Math.abs(RS.v)>6)RS.msg="rvBlocked";
    RS.v*=-0.25;
  }else{
    RS.x=Math.min(W-12,Math.max(12,nx));RS.y=Math.min(H-12,Math.max(12,ny));
    RS.dist+=Math.abs(RS.v)*dt*0.1;
  }
  const draw=6+Math.abs(RS.v)/42*55*(1+rough(RS.x,RS.y))+(RS.auto?4:0);
  RS.batt=Math.min(100,RS.batt-(Math.abs(RS.v)>2?draw*dt*0.0035:-14*dt*0.0035));
  if(dead&&!RS._low){RS._low=1;RS.msg="rvLowBatt"}if(RS.batt>5)RS._low=0;
}
function draw(cv){
  const x=cv.getContext("2d");
  x.clearRect(0,0,W,H);
  /* ground */
  x.fillStyle="#3d2a24";x.fillRect(0,0,W,H);
  for(let i=0;i<W;i+=8)for(let j=0;j<H;j+=8){
    const r=rough(i,j);x.fillStyle=`rgba(${120+r*80|0},${70+r*45|0},${45+r*30|0},0.35)`;
    x.fillRect(i,j,8,8);
  }
  /* flag */
  x.strokeStyle="#ffd479";x.lineWidth=2;x.beginPath();x.moveTo(flag.x,flag.y);x.lineTo(flag.x,flag.y-22);x.stroke();
  x.fillStyle="#ffd479";x.beginPath();x.moveTo(flag.x,flag.y-22);x.lineTo(flag.x+14,flag.y-17);x.lineTo(flag.x,flag.y-12);x.fill();
  /* rocks */
  for(const r of rocks){
    x.fillStyle="rgba(0,0,0,.3)";x.beginPath();x.ellipse(r.x+2,r.y+3,r.r,r.r*0.6,0,0,7);x.fill();
    x.fillStyle="#8a8f98";x.beginPath();x.arc(r.x,r.y,r.r,0,7);x.fill();
    x.fillStyle="#6b7078";x.beginPath();x.arc(r.x-r.r*0.25,r.y-r.r*0.25,r.r*0.6,0,7);x.fill();
  }
  /* rover */
  x.save();x.translate(RS.x,RS.y);x.rotate(RS.h);
  x.fillStyle="rgba(0,0,0,.35)";x.beginPath();x.ellipse(1,2,16,11,0,0,7);x.fill();
  x.fillStyle="#22262e";
  for(const wy of [-9,0,9]){x.fillRect(-4,wy-6,4,4);x.fillRect(-4,wy+2,4,4)}  /* wheels (drawn along sides) */
  x.fillStyle="#dfe5ee";x.strokeStyle="#9aa3b2";x.lineWidth=1;
  x.beginPath();x.roundRect?x.roundRect(-13,-8,26,16,3):x.rect(-13,-8,26,16);x.fill();x.stroke();
  x.fillStyle="#56e4ff";x.beginPath();x.arc(6,0,3.5,0,7);x.fill();           /* camera eye, front */
  x.strokeStyle="#ffd479";x.beginPath();x.moveTo(-8,0);x.lineTo(-16,-6);x.stroke(); /* mast arm */
  x.restore();
}
function loop(now){
  const dt=Math.min(0.05,(now-last)/1000||0.016);last=now;
  step(dt,now);draw(document.getElementById("rvCv"));
  paintHud();
  raf=requestAnimationFrame(loop);
}
let hud={};
function paintHud(){
  if(!hud.sp)return;
  hud.sp.textContent=(Math.abs(RS.v)*0.6).toFixed(0)+" cm/s";
  const draw=6+Math.abs(RS.v)/42*55*(1+rough(RS.x,RS.y))+(RS.auto?4:0);
  hud.pw.textContent=(Math.abs(RS.v)>2?draw:2).toFixed(0)+" W";
  hud.bt.textContent=Math.round(RS.batt)+"%";
  hud.ds.textContent=RS.dist.toFixed(1)+" m";
  hud.dl.textContent=RS.delay+" s";
  hud.st.textContent=RS.msg?t(RS.msg):"";
  RS.msg="";
}
function renderRover(){
  const root=document.getElementById("roverRoot");if(!root)return;
  root.innerHTML=`
  <section class="panel" id="rvSim">
    <h2>${t("rvSimTitle")}</h2><p class="hint">${t("rvSimHint")}</p>
    <canvas id="rvCv" width="${W}" height="${H}" style="width:100%;max-width:${W}px;border-radius:12px;display:block;margin:0 auto"></canvas>
    <div class="presets" style="justify-content:center;gap:6px;margin-top:8px">
      <button type="button" id="rvL">${t("rvLeft")}</button>
      <button type="button" id="rvF">${t("rvFwd")}</button>
      <button type="button" id="rvB">${t("rvBack")}</button>
      <button type="button" id="rvR">${t("rvRight")}</button>
      <button type="button" id="rvAuto" class="on-off">${t("rvAuto")}: ${t(RS.auto?"rvOn":"rvOff")}</button>
    </div>
    <div class="sliders">
      <label><span><b>${t("rvDelay")}</b> <output id="rvDelayOut">${RS.delay} s</output></span><input type="range" id="rvDelay" min="0" max="8" step="1" value="${RS.delay}"></label>
    </div>
    <div class="readouts" id="rvRead"></div>
    <div id="rvStatus" class="cs-status"></div>
    <p class="note">${t("rvNote")}</p>
  </section>
  <section class="panel"><h2>${t("rvLessonsTitle")}</h2><div class="lessons" id="rvLessons"></div></section>
  <section class="panel quiz-panel" id="quiz-rover"><h2 data-i18n="quizTitle"></h2><p class="hint" data-i18n="quizHint"></p><div class="quiz" data-area="rover"></div></section>`;
  mountAcc(document.getElementById("rvLessons"),RVL,-1);
  const row=(k,id)=>`<div><i>${k}</i><b id="${id}"></b></div>`;
  document.getElementById("rvRead").innerHTML=
    row(t("rvSpeed"),"rvSp")+row(t("rvPower"),"rvPw")+row(t("rvBatt"),"rvBt")+row(t("rvDist"),"rvDs")+row(t("rvDelay"),"rvDl");
  hud={sp:document.getElementById("rvSp"),pw:document.getElementById("rvPw"),bt:document.getElementById("rvBt"),
       ds:document.getElementById("rvDs"),dl:document.getElementById("rvDl"),st:document.getElementById("rvStatus")};
  mkRocks();
  const bindHold=(id,act)=>{
    const el=document.getElementById(id);
    const on=e=>{e.preventDefault();if(!RS.auto)queueCmd(act,1)};
    const off=e=>{e.preventDefault();queueCmd(act,0)};
    el.addEventListener("pointerdown",on);el.addEventListener("pointerup",off);
    el.addEventListener("pointerleave",off);el.addEventListener("pointercancel",off);
  };
  bindHold("rvF","F");bindHold("rvB","B");bindHold("rvL","L");bindHold("rvR","R");
  document.getElementById("rvAuto").addEventListener("click",e=>{
    RS.auto=!RS.auto;KEYS.F=KEYS.B=KEYS.L=KEYS.R=0;queue=[];
    e.target.textContent=t("rvAuto")+": "+t(RS.auto?"rvOn":"rvOff");
  });
  document.getElementById("rvDelay").addEventListener("input",e=>{
    RS.delay=+e.target.value;document.getElementById("rvDelayOut").textContent=RS.delay+" s";
  });
  if(!renderRover._keys){
    renderRover._keys=1;
    const km={ArrowUp:"F",ArrowDown:"B",ArrowLeft:"L",ArrowRight:"R"};
    addEventListener("keydown",e=>{if(curArea!=="rover"||RS.auto)return;const a=km[e.key];if(a&&!e.repeat){e.preventDefault();queueCmd(a,1)}});
    addEventListener("keyup",e=>{const a=km[e.key];if(a)queueCmd(a,0)});
  }
  cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop);
  root.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(STR[LANG][k])el.textContent=STR[LANG][k]});
  if(typeof renderQuizzes==="function")renderQuizzes();
  if(typeof refreshDone==="function")refreshDone();
}
EXT_RENDER.push(renderRover);
renderRover();
})();
