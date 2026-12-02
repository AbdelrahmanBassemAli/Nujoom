"use strict";
/* Levels: every lesson gets a difficulty chip (beginner/intermediate/advanced),
   a per-track level picker filters the lesson lists, and quizzes tag each
   question and prefer the picked level. Adds advanced lessons per track.
   Additive, offline, persisted in localStorage lab-level. */
(function(){
if(typeof document==="undefined")return;
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const t=k=>(typeof STR!=="undefined"&&STR[LANG]&&STR[LANG][k])||k;

Object.assign(STR.en,{lvAll:"All levels",lvB:"Beginner",lvI:"Intermediate",lvA:"Advanced",lvPick:"Level:"});
Object.assign(STR.ar,{lvAll:"كل المستويات",lvB:"مبتدئ",lvI:"متوسط",lvA:"متقدم",lvPick:"المستوى:"});

/* ---------- advanced lessons, appended to each track's source array ---------- */
const ADV={
robotics:[
{en:{title:"PID control: making motors behave",tag:"control theory",body:"A proportional controller pushes harder the further you are from the target, but it overshoots and oscillates. Add the integral term to erase steady error, and the derivative term to damp the oscillation. Tuning means trading speed against stability: raise P until it oscillates, add D to calm it, then a little I to remove the remaining offset."},
 ar:{title:"التحكم PID: خلّي الموتور يتظبط",tag:"نظرية التحكم",body:"التحكم التناسبي (P) بيدوس أقوى كل ما تبعد عن الهدف، بس بيعدّي الهدف ويهتز. ضيف التكامل (I) عشان يمسح الخطأ الثابت، والتفاضل (D) عشان يهدّي الاهتزاز. الضبط مقايضة بين السرعة والثبات: ارفع P لحد ما يهتز، ضيف D يهدّيه، وبعدين شوية I يشيلوا الباقي."}},
{en:{title:"Interrupts and timers",tag:"real-time basics",body:"Polling wastes cycles and misses fast events. An interrupt lets a pin or timer wake the code the moment something happens: encoders counting wheel ticks, or a timer giving you an exact 1 ms heartbeat. Keep interrupt routines short, set a flag and do the real work in the main loop, or you will miss the next event."},
 ar:{title:"المقاطعات والمؤقتات",tag:"أساسيات الوقت الحقيقي",body:"السؤال المتكرر (polling) بيضيّع وقت وبيفوّت أحداث سريعة. المقاطعة (interrupt) بتخلي طرف أو مؤقت يصحّي الكود لحظة ما حاجة تحصل: عدّادات العجلات، أو مؤقت يديك نبضة 1 مللي ثانية مظبوطة. خلّي كود المقاطعة قصير، ارفع علَم واعمل الشغل الحقيقي في اللوب الأساسي، وإلا هتفوّت الحدث الجاي."}},
{en:{title:"Sensor fusion with a Kalman filter",tag:"estimation",body:"Every sensor lies a little: the IMU drifts, the GPS jumps. A Kalman filter keeps a belief about the state and its uncertainty, predicts it forward with a motion model, then corrects it with each measurement, trusting each source in proportion to how sure it is. The result is smoother and more accurate than any single sensor."},
 ar:{title:"دمج الحساسات بفلتر كالمان",tag:"التقدير",body:"كل حساس بيكدب شوية: الـIMU بينحرف والـGPS بينط. فلتر كالمان بيحتفظ باعتقاد عن الحالة وعدم يقينها، بيتوقعها لقدام بنموذج حركة، وبعدين يصححها بكل قراءة، واثق في كل مصدر بنسبة يقينه. النتيجة أنعم وأدق من أي حساس لوحده."}}],
space:[
{en:{title:"Orbital mechanics math: vis-viva and delta-v",tag:"the real equations",body:"Vis-viva, v² = GM(2/r − 1/a), gives the speed at any radius r for an orbit with semi-major axis a. Mission design is delta-v accounting: every manoeuvre spends from a budget set by the rocket equation, where each doubling of delta-v costs far more than double the fuel because you must carry the fuel's fuel."},
 ar:{title:"حساب الميكانيكا المدارية: vis-viva ودلتا-v",tag:"المعادلات الحقيقية",body:"معادلة vis-viva، v² = GM(2/r − 1/a)، بتديك السرعة عند أي نصف قطر r لمدار نصف محوره a. تصميم المهمة هو حساب دلتا-v: كل مناورة بتصرف من ميزانية بيحددها معادلة الصاروخ، وكل مضاعفة في دلتا-v بتكلف أكتر من ضعف الوقود لأنك شايل وقود الوقود."}},
{en:{title:"Hohmann transfers, step by step",tag:"orbital manoeuvres",body:"The cheapest way between two circular orbits is an ellipse that kisses both: burn prograde at the low orbit to raise the apogee to the high orbit, coast half an ellipse, then burn again to circularise. It trades time for fuel. Low-thrust electric engines cannot do impulsive burns, so they spiral instead, which is efficient but slow."},
 ar:{title:"انتقالات هومان خطوة خطوة",tag:"مناورات مدارية",body:"أرخص طريق بين مدارين دائريين هو قطع ناقص بيلمس الاتنين: حرق مع الاتجاه في المدار المنخفض يرفع الأوج للمدار العالي، سايح نص قطع ناقص، وبعدين حرق تاني للتدوير. ده بيصرف وقت عشان يوفر وقود. المحركات الكهربائية ضعيفة الدفع مش بتقدر تعمل حرق لحظي، فبتلف حلزوني، كفء بس بطيء."}},
{en:{title:"Link budgets: will your signal arrive?",tag:"communications math",body:"A link budget adds gains and subtracts losses in decibels: transmit power plus antenna gains, minus free-space path loss, which grows with distance squared and frequency squared, minus atmospheric and pointing losses, equals received power. If that beats the receiver sensitivity by a margin of about 3 dB or more, the link closes and data flows."},
 ar:{title:"ميزانية الوصلة: إشارتك هتوصل؟",tag:"حساب الاتصالات",body:"ميزانية الوصلة بتجمع المكاسب وتطرح الفقد بالديسيبل: قدرة الإرسال زائد كسب الهوائيات، ناقص فقد المسار الحر اللي بيكبر مع مربع المسافة ومربع التردد، ناقص فقد الجو والتوجيه، يساوي القدرة المستقبَلة. لو ده عدّى حساسية المستقبل بهامش حوالي 3 ديسيبل أو أكتر، الوصلة بتقفل والبيانات بتمشي."}}],
ai:[
{en:{title:"Gradient descent, the math",tag:"how models learn",body:"The loss measures how wrong the model is; its gradient points uphill, so we step the other way: w = w − lr × dL/dw. The learning rate is the step size: too large and the loss diverges or oscillates, too small and training crawls. Every neural network, however deep, learns by this same loop of forward pass, loss, backward gradients, update."},
 ar:{title:"الانحدار التدريجي، الرياضيات",tag:"النماذج بتتعلم إزاي",body:"الخسارة بتقيس النموذج غلطان قد إيه؛ والتدرج بتاعها بيشاور لفوق، فإحنا بنمشي العكس: w = w − lr × dL/dw. معدل التعلم هو حجم الخطوة: كبير أوي والخسارة بتتفرقش أو بتهتز، صغير أوي والتدريب بيزحف. كل شبكة عصبية مهما كبرت بتتعلم بنفس اللوب: تمرير لقدام، خسارة، تدرجات لورا، تحديث."}},
{en:{title:"Metrics beyond accuracy",tag:"evaluation",body:"Accuracy lies on imbalanced data. Precision asks: of everything I flagged, how much was real? Recall asks: of everything real, how much did I catch? The F1 score balances both, and the confusion matrix shows exactly which classes get mixed up. Pick the metric that matches the cost: a missed fault and a false alarm rarely cost the same."},
 ar:{title:"مقاييس أبعد من الدقة",tag:"التقييم",body:"الدقة بتكدب مع البيانات غير المتوازنة. الـprecision بيسأل: من كل اللي علّمته، قد إيه حقيقي؟ والـrecall بيسأل: من كل الحقيقي، قد إيه مسكته؟ ومقياس F1 بيوازن الاتنين، ومصفوفة الالتباس بتوضح بالظبط أنهي فئات بتتلخبط. اختار المقياس اللي يطابق التكلفة: عطل مفوّت وإنذار كاذب نادرًا بيكلفوا نفس الحاجة."}},
{en:{title:"ML on satellites: edge deployment",tag:"applied",body:"Running models in orbit means tiny compute, hard power limits and radiation. So models are quantised to int8, pruned, and run on frameworks like TensorFlow Lite; only results, not raw data, go down the precious link. Onboard screening is the killer app: discard cloudy images before downlink, or flag anomalies in telemetry without waiting for the ground."},
 ar:{title:"الذكاء الاصطناعي على الأقمار: التشغيل على الحافة",tag:"تطبيقي",body:"تشغيل النماذج في المدار يعني حسابات صغيرة وحدود طاقة صارمة وإشعاع. فالنماذج بتتكمّم لـint8 وبتتقلّم وبتشتغل على أطر زي TensorFlow Lite؛ وبس النتايج، مش البيانات الخام، اللي بتنزل في الوصلة الغالية. الفرز على القمر هو التطبيق القاتل: ارمي الصور المغيمة قبل الإرسال، أو علّم الشذوذ في التليمترية من غير ما تستنى الأرض."}}],
cubesat:[
{en:{title:"Designing the ADCS control loop",tag:"advanced design",body:"A pointing loop senses attitude, estimates the error, and commands actuators, typically at a few hertz. Magnetorquers can only produce torque perpendicular to the local magnetic field, so some axes are uncontrollable at times and the design must wait for the field to rotate along the orbit. Wheels desaturate as they absorb momentum, so the budget includes momentum dumps through the magnetorquers."},
 ar:{title:"تصميم لوب التحكم في الاتجاه ADCS",tag:"تصميم متقدم",body:"لوب التوجيه بيحس بالاتجاه ويقدّر الخطأ ويدي أوامر للمشغّلات، عادة كام هرتز. الـmagnetorquers بتقدر تعمل عزم عمودي بس على المجال المغناطيسي المحلي، فبعض المحاور مش قابلة للتحكم أوقات معينة والتصميم بيستنى المجال يلف مع المدار. العجلات بتتشبع وهي بتمتص العزم الزاوي، فالميزانية بتشمل تفريغ العزم عن طريق الـmagnetorquers."}},
{en:{title:"CubeSat link budget by the numbers",tag:"advanced design",body:"A 1 W UHF transmitter with a simple monopole, 400 km up, delivers a signal tens of decibels above noise at a good ground station, enough for a few kilobits per second. Moving to S-band raises data rate a hundredfold but demands pointing and eats power. The exercise: write every gain and loss in dB, find the weakest term, and fix that one first."},
 ar:{title:"ميزانية وصلة الكيوبسات بالأرقام",tag:"تصميم متقدم",body:"مرسل UHF بقدرة 1 واط بهوائي بسيط، على ارتفاع 400 كم، بيوصّل إشارة أعلى من الضوضاء بعشرات الديسيبل لمحطة أرضية كويسة، وده يكفي كام كيلوبت في الثانية. الانتقال لـS-band بيزود معدل البيانات مئة ضعف بس بيطلب توجيه دقيق وبياكل طاقة. التمرين: اكتب كل كسب وفقد بالديسيبل، لاقي أضعف حلقة، وابدأ بيها."}}
],
rover:[
{en:{title:"Visual odometry, under the hood",tag:"estimation on Mars",body:"Visual odometry picks strong features in a stereo pair, corners and rock edges, matches them to the next pair, and solves for the camera motion that explains how every feature moved. Scale comes from the known stereo baseline, so drift drops to about one percent of distance. Feature-poor ground, dunes or shadow, starves the matcher, which is why it always runs fused with wheel odometry and the IMU."},
 ar:{title:"الملاحة البصرية من جوّه",tag:"التقدير على المريخ",body:"الملاحة البصرية بتختار معالم قوية في صورتي الستيريو، حروف وزوايا الصخور، وتطابقها مع الصورة اللي بعدها، وتحل لحركة الكاميرا اللي تفسّر إزاي كل معلم اتحرك. المقياس بييجي من قاعدة الستيريو المعروفة، فالانحراف بينزل لحوالي واحد في المية من المسافة. الأرض الفقيرة في المعالم، كثبان أو ظل، بتجوّع المطابق، وعشان كده بتشتغل دايمًا مدمجة بعدّاد العجلات والـIMU."}},
{en:{title:"Path planning with cost maps",tag:"autonomy internals",body:"AutoNav turns stereo images into a cost map: every cell gets a price from slope, roughness and step height, and some cells are simply forbidden. A search like A* then finds the cheapest path to the goal, trading distance against danger. Because the rover reimages as it drives, the map and the plan are rebuilt on board, so it reacts to rocks Earth never saw."},
 ar:{title:"تخطيط المسار بخرايط التكلفة",tag:"مكونات القيادة الذاتية",body:"AutoNav بيحوّل صور الستيريو لخريطة تكلفة: كل خلية ليها سعر من الميل والخشونة وارتفاع الدرجة، وبعض الخلايا ممنوعة خالص. بحث زي A* بيلاقي أرخص طريق للهدف، موازن المسافة ضد الخطر. ولأن الروفر بيعيد التصوير وهو ماشي، الخريطة والخطة بيتبنوا من جديد على المركبة، فبيتفاعل مع صخور الأرض مخططينهاش."}}
]};
try{if(typeof LESSONS!=="undefined")ADV.robotics.forEach(l=>LESSONS.push(l))}catch(e){}
try{if(typeof CONCEPTS!=="undefined")ADV.space.forEach(l=>CONCEPTS.push(l))}catch(e){}
try{if(typeof AILESS!=="undefined")ADV.ai.forEach(l=>AILESS.push(l))}catch(e){}
try{if(typeof CSL!=="undefined")ADV.cubesat.forEach(l=>CSL.push(l))}catch(e){}
try{if(typeof RVL!=="undefined")ADV.rover.forEach(l=>RVL.push(l))}catch(e){}
const ADV_KEYS={};Object.values(ADV).flat().forEach(l=>ADV_KEYS[l.en.title]=1);

/* ---------- quiz: tag levels, add advanced questions ---------- */
if(typeof QUIZ!=="undefined"){
  ["robotics","space","ai","cubesat","rover"].forEach(a=>{(QUIZ[a]||[]).forEach((q,i)=>{if(!q.l)q.l=i<3?"b":"i"})});
  const AQ={
  robotics:[
  {l:"a",en:{q:"Why keep interrupt service routines short?",o:["To avoid missing the next event","To save battery only","Shorter code compiles","No reason"]},ar:{q:"ليه كود المقاطعة (ISR) لازم يبقى قصير؟",o:["عشان منفوّتش الحدث الجاي","عشان نوفر بطارية بس","الكود القصير بيترجم","مفيش سبب"]},a:0},
  {l:"a",en:{q:"In a PID loop, what does the derivative term mainly do?",o:["Damps oscillation","Removes steady error","Speeds the clock","Filters noise"]},ar:{q:"في لوب PID، الجزء التفاضلي (D) بيعمل إيه أساسًا؟",o:["بيهدّي الاهتزاز","بيشيل الخطأ الثابت","بيسرّع الساعة","بيفلتر الضوضاء"]},a:0},
  {l:"a",en:{q:"A Kalman filter weighs each measurement by…",o:["Its age","Its uncertainty","Its size","Its voltage"]},ar:{q:"فلتر كالمان بيوزن كل قراءة على أساس…",o:["عمرها","عدم يقينها","حجمها","فولتها"]},a:1}],
  space:[
  {l:"a",en:{q:"In the rocket equation, doubling delta-v…",o:["Doubles the fuel","Costs far more than double the fuel","Halves the fuel","Changes nothing"]},ar:{q:"في معادلة الصاروخ، مضاعفة دلتا-v…",o:["بتضاعف الوقود","بتكلف أكتر بكتير من ضعف الوقود","بتنصّف الوقود","مش بتغير حاجة"]},a:1},
  {l:"a",en:{q:"By vis-viva, an elliptical orbit moves fastest at…",o:["Apogee","Perigee","Semi-major axis","Node"]},ar:{q:"حسب vis-viva، المدار الإهليجي بيبقى أسرع ما يمكن عند…",o:["الأوج","الحضيض","نصف المحور الأكبر","العقدة"]},a:1},
  {l:"a",en:{q:"A Hohmann transfer between circular orbits needs…",o:["One burn","Two burns","Continuous thrust","No fuel"]},ar:{q:"انتقال هومان بين مدارين دائريين محتاج…",o:["حرق واحد","حرقين","دفع مستمر","مفيش وقود"]},a:1}],
  ai:[
  {l:"a",en:{q:"Precision asks which question?",o:["Of everything real, what did I catch?","Of everything I flagged, how much was real?","How fast is training?","How big is the model?"]},ar:{q:"الـprecision بيسأل أنهي سؤال؟",o:["من كل الحقيقي، مسكت قد إيه؟","من كل اللي علّمته، قد إيه حقيقي؟","التدريب سريع قد إيه؟","النموذج كبير قد إيه؟"]},a:1},
  {l:"a",en:{q:"A learning rate that is too large makes the loss…",o:["Converge faster always","Diverge or oscillate","Reach zero","Stay constant"]},ar:{q:"معدل التعلم الكبير أوي بيخلي الخسارة…",o:["تتقارب أسرع دايمًا","تتباعد أو تهتز","توصل صفر","تفضل ثابتة"]},a:1},
  {l:"a",en:{q:"High recall means…",o:["Few false alarms","Few real cases missed","Perfect accuracy","Fast training"]},ar:{q:"recall عالي معناه…",o:["إنذارات كاذبة قليلة","حالات حقيقية مفوّتة قليلة","دقة مثالية","تدريب سريع"]},a:1}],
  cubesat:[
  {l:"a",en:{q:"Reaction wheels desaturate over time, so CubeSats…",o:["Replace them in orbit","Dump momentum through magnetorquers","Spin the payload","Turn off pointing"]},ar:{q:"عجلات رد الفعل بتتشبع مع الوقت، فالكيوبسات…",o:["بيغيّرها في المدار","بيفرّغ العزم عن طريق الـmagnetorquers","بيلف الحمولة","بيقفل التوجيه"]},a:1},
  {l:"a",en:{q:"B-dot detumbling needs which measurement?",o:["Sun angle","Magnetic field change rate","Star positions","Temperature"]},ar:{q:"إيقاف اللفة بـB-dot محتاج أنهي قياس؟",o:["زاوية الشمس","معدل تغير المجال المغناطيسي","مواقع النجوم","الحرارة"]},a:1},
  {l:"a",en:{q:"Free-space path loss grows with…",o:["Distance only","Distance squared","The square root of distance","Nothing"]},ar:{q:"فقد المسار الحر بيكبر مع…",o:["المسافة بس","مربع المسافة","جذر المسافة","ولا حاجة"]},a:1}],
  rover:[
  {l:"a",en:{q:"Why fuse wheel odometry, IMU and visual odometry?",o:["Redundancy looks cool","Each drifts or fails alone; fusion corrects them","It saves power","NASA requires three sensors"]},ar:{q:"ليه دمج عدّاد العجلات والـIMU والملاحة البصرية؟",o:["التكرار شكله حلو","كل واحد بينحرف أو يفشل لوحده؛ الدمج بيصححهم","بيوفر طاقة","ناسا بتشترط 3 حساسات"]},a:1},
  {l:"a",en:{q:"In a cost map, a steep rocky cell gets…",o:["A low cost","A high or forbidden cost","Deleted","A bonus"]},ar:{q:"في خريطة التكلفة، الخلية المايلة المليانة صخور بتاخد…",o:["تكلفة قليلة","تكلفة عالية أو ممنوعة","بتتمسح","مكافأة"]},a:1},
  {l:"a",en:{q:"An RTG's main advantage over solar is…",o:["It is lighter","Steady power day and night, immune to dust","It is cheaper","It needs no shielding"]},ar:{q:"ميزة الـRTG الأساسية عن الشمسي هي…",o:["أخف","طاقة ثابتة ليل نهار ومش متأثرة بالتراب","أرخص","مش محتاج تدريع"]},a:1}]};
  Object.keys(AQ).forEach(a=>{if(QUIZ[a])AQ[a].forEach(q=>QUIZ[a].push(q))});
}

/* ---------- level picking ---------- */
const TRACKS=["robotics","space","ai","cubesat","rover"];
const current=()=>{try{return localStorage.getItem("lab-level")||"all"}catch(e){return "all"}};
window.LEVELS={
  current,
  pool(a){
    const f=current();if(f==="all"||typeof QUIZ==="undefined"||!QUIZ[a])return QUIZ?QUIZ[a]:[];
    const m=QUIZ[a].filter(q=>(q.l||"b")===f);
    return m.length>=3?m:QUIZ[a];
  }
};
function levelOf(a,i,n,el){
  const k=(el.querySelector(".l-done")||{}).dataset?el.querySelector(".l-done").dataset.k:"";
  if(ADV_KEYS[k])return "a";
  if(i<Math.ceil(n*0.5))return "b";
  if(i<Math.ceil(n*0.8))return "i";
  return "a";
}
function apply(){
  const f=current();
  TRACKS.forEach(a=>{
    const area=$("#area-"+a);if(!area)return;
    const ls=$$(".lesson",area);if(!ls.length)return;
    /* picker bar */
    let bar=$("#lvbar-"+a);
    if(!bar){
      const panel=area.querySelector(".lessons")&&area.querySelector(".lessons").closest(".panel");
      bar=document.createElement("div");bar.className="presets lv-bar";bar.id="lvbar-"+a;
      bar.innerHTML=`<span class="lv-lab">${t("lvPick")}</span>`+["all","b","i","a"].map(v=>`<button type="button" data-v="${v}">${t(v==="all"?"lvAll":"lv"+v.toUpperCase())}</button>`).join("");
      if(panel)panel.insertBefore(bar,panel.children[1]||null);else area.insertBefore(bar,area.firstChild);
      $$("button",bar).forEach(b=>b.addEventListener("click",()=>{
        try{localStorage.setItem("lab-level",b.dataset.v)}catch(e){}
        if(typeof QS!=="undefined")TRACKS.forEach(x=>{QS[x]=null});
        apply();if(typeof renderQuizzes==="function")renderQuizzes();
      }));
    }
    $(".lv-lab",bar).textContent=t("lvPick");
    $$("button",bar).forEach(b=>{b.classList.toggle("on",b.dataset.v===f);b.textContent=t(b.dataset.v==="all"?"lvAll":"lv"+b.dataset.v.toUpperCase())});
    ls.forEach((el,i)=>{
      const lv=el.dataset.level||levelOf(a,i,ls.length,el);
      el.dataset.level=lv;
      const holder=el.querySelector(".l-tag");
      if(holder&&!holder.querySelector(".lv"))holder.insertAdjacentHTML("afterend",` <em class="lv lv-${lv}">${t("lv"+lv.toUpperCase())}</em>`);
      const chip=el.querySelector(".lv");if(chip){chip.className="lv lv-"+lv;chip.textContent=t("lv"+lv.toUpperCase())}
      el.style.display=(f==="all"||lv===f)?"":"none";
    });
  });
}
EXT_RENDER.push(apply);
document.addEventListener("DOMContentLoaded",()=>setTimeout(apply,50));
})();
