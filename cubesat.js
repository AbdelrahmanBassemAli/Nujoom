"use strict";
/* CubeSat Design track: lessons + a power-budget / orbit mission designer.
   Zero dependencies, offline-first, same patterns as space.js / ai.js. */
(function(){
if(typeof document==="undefined")return;

Object.assign(STR.en,{
  areaCubesat:"CubeSat Design",
  areaDescCubesat:"Design a small satellite: subsystems, power budget, orbit and comms.",
  csSimTitle:"Design your CubeSat",
  csSimHint:"Pick a size, an orbit and a payload, and see whether your power budget closes.",
  csSize:"Size",csAlt:"Orbit altitude",csPayload:"Payload power",csTx:"Transmitter power",csDuty:"Payload duty cycle",
  csPeriod:"Orbital period",csEclipse:"Eclipse (worst case)",csGen:"Power generated (avg)",csUse:"Power used (avg)",
  csMargin:"Power margin",csBatt:"Eclipse battery use",csLife:"Orbit lifetime (rough)",
  csGood:"Power budget closes with healthy margin ✓",
  csTight:"Budget closes, but it is tight. Add margin.",
  csBad:"Budget does not close: you use more than you make ✗",
  csNote:"Estimates for learning: real missions close these budgets with detailed analysis and testing.",
  csLessonsTitle:"CubeSat lessons"});
Object.assign(STR.ar,{
  areaCubesat:"تصميم الكيوبسات",
  areaDescCubesat:"صمّم قمر صناعي صغير: الأنظمة، ميزانية الطاقة، المدار والاتصالات.",
  csSimTitle:"صمّم الكيوبسات بتاعك",
  csSimHint:"اختار الحجم والمدار والحمولة، وشوف ميزانية الطاقة بتاعتك بتقفل ولا لأ.",
  csSize:"الحجم",csAlt:"ارتفاع المدار",csPayload:"قدرة الحمولة",csTx:"قدرة المرسل",csDuty:"نسبة تشغيل الحمولة",
  csPeriod:"الفترة المدارية",csEclipse:"الخسوف (أسوأ حالة)",csGen:"الطاقة المتولدة (متوسط)",csUse:"الطاقة المستهلكة (متوسط)",
  csMargin:"هامش الطاقة",csBatt:"استهلاك البطارية في الخسوف",csLife:"عمر المدار (تقريبي)",
  csGood:"ميزانية الطاقة بتقفل بهامش كويس ✓",
  csTight:"الميزانية بتقفل، بس على الآخر. زوّد الهامش.",
  csBad:"الميزانية مش بتقفل: بتستهلك أكتر مما بتولّد ✗",
  csNote:"الأرقام دي تقديرية للتعلم: المهمات الحقيقية بتقفل الميزانيات دي بتحليل مفصّل واختبارات.",
  csLessonsTitle:"دروس الكيوبسات"});

const CSL=[
{img:"cubesat",
 en:{title:"What is a CubeSat?",tag:"the 10 cm standard",body:"A CubeSat is a small satellite built from 10 × 10 × 10 cm units called U. A 1U weighs about 1 to 1.3 kg. The standard, started at Cal Poly in 1999, fixed the size and the deployer interface, so anyone who follows it can buy a ride to space. That is what opened satellites to universities and schools: missions that once cost millions now fit in a shoebox and a student budget."},
 ar:{title:"ما هو الكيوبسات؟",tag:"معيار الـ10 سم",body:"الكيوبسات قمر صناعي صغير متبني من وحدات 10 × 10 × 10 سم اسمها U. الوحدة الواحدة (1U) بتوزن حوالي 1 لـ 1.3 كيلو. المعيار ده بدأ في جامعة كال بولي سنة 1999 وثبّت المقاس وطريقة الإطلاق من الـdeployer، فأي حد بيمشي عليه يقدر يحجز رحلة للفضاء. ده اللي فتح الأقمار للجامعات والمدارس: مهمات كانت بتكلف ملايين بقت في علبة جزمة وبميزانية طلبة."}},
{en:{title:"Structure and sizes",tag:"1U to 6U",body:"CubeSats scale by stacking units: 1U, 2U, 3U and 6U are the common ones. The frame is usually aluminium with four rails that slide into the deployer, and the rails are the only part that touches it. Design rules set where the center of mass must sit and which faces may carry switches and connectors, so the satellite leaves the deployer safely without touching its neighbours."},
 ar:{title:"الهيكل والأحجام",tag:"من 1U لـ 6U",body:"الكيوبسات بيكبر بتكديس الوحدات: 1U و2U و3U و6U هي الأشهر. الهيكل غالبًا ألومونيوم فيه 4 قضبان (rails) بتتزلق جوّه الـdeployer، وهي الجزء الوحيد اللي بيلمسه. قواعد التصميم بتحدد مكان مركز الكتلة وأنهي أوجه يجوز يكون عليها مفاتيح ووصلات، عشان القمر يخرج بأمان من غير ما يخبط في جيرانه."}},
{en:{title:"Subsystems overview",tag:"what is inside",body:"Almost every CubeSat carries the same organs: an onboard computer (OBC) that runs the mission, an electrical power system (EPS) that gathers and distributes energy, an attitude system (ADCS) that points the satellite, a radio (COMMS) to talk to Earth, a payload that does the actual mission, and the structure with thermal control that keeps everything at a survivable temperature."},
 ar:{title:"أنظمة القمر الصغير",tag:"اللي جوّه",body:"تقريبًا أي كيوبسات فيه نفس الأعضاء: كمبيوتر (OBC) بيشغّل المهمة، نظام طاقة (EPS) بيجمع ويوزّع الكهربا، نظام توجيه (ADCS) بيظبط اتجاه القمر، راديو (COMMS) بيكلم الأرض، حمولة (payload) بتعمل المهمة نفسها، والهيكل مع التحكم الحراري اللي بيخلي كل حاجة في حرارة تعيش فيها."}},
{en:{title:"Power: panels and batteries",tag:"the energy budget",body:"Body-mounted solar cells convert about 30 percent of sunlight, and only the Sun-lit faces generate. Every orbit has an eclipse where the battery carries the whole satellite. So design starts with an energy budget: average generation over an orbit must exceed average consumption with margin, and the battery must survive the eclipse without draining below its safe depth of discharge, usually about 80 percent."},
 ar:{title:"الطاقة: الألواح والبطاريات",tag:"ميزانية الطاقة",body:"الخلايا الشمسية على جسم القمر بتحوّل حوالي 30% من ضوء الشمس، والأوجه اللي في الشادو مش بتولّد حاجة. كل لفة فيها خسوف البطارية فيه شايلة القمر كله. عشان كده التصميم بيبدأ بميزانية طاقة: متوسط التوليد في اللفة لازم يعدي متوسط الاستهلاك بهامش، والبطارية لازم تعدّي الخسوف من غير ما تنزل تحت حد التفريغ الآمن، غالبًا حوالي 80%."}},
{en:{title:"Orbits and lifetime",tag:"low Earth orbit",body:"CubeSats fly in low Earth orbit, roughly 300 to 800 km. Below about 600 km the thin upper atmosphere drags the satellite down: from 400 km a CubeSat may last months to a couple of years, while at 700 km it can stay for decades. Sun-synchronous orbits keep the same local lighting on every pass, which cameras love. Rules now push operators to deorbit within about 5 years after the mission ends."},
 ar:{title:"المدارات وعمر المهمة",tag:"المدار الأرضي المنخفض",body:"الكيوبسات بيطير في المدار الأرضي المنخفض، تقريبًا من 300 لـ 800 كم. تحت حوالي 600 كم الغلاف الجوي الرفيع بيسحب القمر لتحت: من 400 كم الكيوبسات ممكن يعيش شهور لسنتين، وعلى 700 كم ممكن يفضل عقود. المدار المتزامن مع الشمس بيحافظ على نفس الإضاءة في كل مرور، وده بتحبه الكاميرات. القواعد دلوقتي بتضغط إن القمر ينزل من المدار في حدود 5 سنين بعد نهاية المهمة."}},
{en:{title:"Attitude control (ADCS)",tag:"pointing",body:"Right after deployment the satellite tumbles. Magnetorquers, coils that push against Earth's magnetic field, run a B-dot algorithm to kill the spin using only a magnetometer. For fine pointing, reaction wheels spin up to rotate the satellite against them, while sun sensors and magnetometers tell the computer where it is facing. Cameras and antennas usually need pointing within a degree or better."},
 ar:{title:"التحكم في الاتجاه (ADCS)",tag:"التوجيه",body:"أول ما القمر بينزل من الـdeployer بيكون بيلف. الـmagnetorquers، ملفات بتتنافر مع المجال المغناطيسي للأرض، بتشغّل خوارزمية B-dot عشان توقف اللفة باستخدام مقياس مغناطيسي بس. للتوجيه الدقيق، عجلات رد الفعل (reaction wheels) بتلف فبتدوّر القمر عكسها، وحساسات الشمس والمغناطيسية بتقول للكمبيوتر وشّه فين. الكاميرات والهوائيات غالبًا محتاجة توجيه في حدود درجة أو أقل."}},
{en:{title:"Communications",tag:"talking to Earth",body:"Most CubeSats start on UHF/VHF amateur bands: simple, cheap and licensed for education, but slow, a few kilobits per second. S-band transmitters reach megabits for imaging missions but cost more power and pointing. A ground station sees the satellite for only a few minutes per pass, a few passes a day, so the link budget, how much signal actually arrives, decides how much data the mission can bring down."},
 ar:{title:"الاتصالات",tag:"الكلام مع الأرض",body:"أغلب الكيوبسات بتبدأ على ترددات UHF/VHF للهواة: بسيطة ورخيصة ومرخّصة للتعليم، بس بطيئة، كام كيلوبت في الثانية. مرسلات S-band بتوصل ميجابت لمهمات التصوير، بس بتكلف طاقة وتوجيه أدق. محطة الأرض بتشوف القمر دقايق معدودة في المرور، وكام مرور في اليوم، فميزانية الوصلة، يعني قد إيه إشارة بتوصل فعلًا، هي اللي بتحدد كام بيانات المهمة هتنزل."}},
{en:{title:"Onboard computer and software",tag:"the brain",body:"The OBC runs flight software organised in states: safe, idle, mission, downlink. Radiation can flip bits or hang the processor, so a hardware watchdog restarts it if it stops responding, and safe mode keeps the satellite alive and Sun-pointed while the team debugs from the ground. Critical code is kept small and tested far more than it is clever."},
 ar:{title:"الكمبيوتر والسوفتوير",tag:"المخ",body:"الـOBC بيشغّل سوفتوير الطيران متقسّم لحالات: آمن، خامل، مهمة، إرسال. الإشعاع ممكن يقلب بتات أو يعلّق المعالج، عشان كده فيه watchdog هاردوير بيعيد التشغيل لو المعالج وقف، والوضع الآمن بيخلي القمر عايش وباصص للشمس لحد ما الفريق يصلّح من الأرض. الكود المهم بيتكتب صغير ويتختبر كتير، مش بيتكتب شاطر."}},
{en:{title:"Thermal design",tag:"not just cold",body:"Space is not simply cold: in sunlight the satellite bakes, in eclipse it freezes, and there is no air to carry heat away, only radiation and conduction. Passive control does most of the work: surface coatings choose how much Sun is absorbed and how much heat is radiated, MLI blankets slow the swings, and the battery, the most sensitive part, is kept near 0 to 20 °C."},
 ar:{title:"التصميم الحراري",tag:"مش برد وبس",body:"الفضاء مش برد على طول: في الشمس القمر بيستوي، وفي الخسوف بيتجمّد، ومفيش هوا ينقل الحرارة، بس إشعاع وتوصيل. التحكم السلبي بيعمل أغلب الشغل: طلاء الأسطح بيختار قد إيه شمس تتامتص وقد إيه حرارة تتشع، بطاطين الـMLI بتبطّئ التقلبات، والبطارية، أحساس جزء، بتتخلى قريب من 0 لـ 20 درجة."}},
{en:{title:"From idea to launch",tag:"mission design",body:"A mission starts with one sentence: what should the satellite prove or measure? Requirements flow from that into a concept of operations, budgets for mass, power and data, each with margin, and then a test program: vibration to survive the rocket, thermal vacuum to survive orbit. Most CubeSats fly as rideshare passengers in deployers. Nayif-1, built by students in the UAE, flew exactly this path in 2017."},
 ar:{title:"من الفكرة للإطلاق",tag:"تصميم المهمة",body:"المهمة بتبدأ بجملة واحدة: القمر المفروض يثبت أو يقيس إيه؟ منها بتنزل المتطلبات لمفهوم التشغيل، وميزانيات للكتلة والطاقة والبيانات، كل واحدة بهامش، وبعدين برنامج اختبارات: اهتزاز عشان ينجوا من الصاروخ، وفراغ حراري عشان ينجوا من المدار. أغلب الكيوبسات بتطير كركاب إضافيين في deployers. نايف-1، اللي بناه طلبة في الإمارات، طار بنفس الطريق ده سنة 2017."}}
];

if(typeof QUIZ!=="undefined")QUIZ.cubesat=[
{en:{q:"How big is one CubeSat unit (1U)?",o:["10 × 10 × 10 cm","1 × 1 × 1 m","10 × 10 × 10 mm","30 × 30 × 30 cm"]},ar:{q:"حجم وحدة الكيوبسات الواحدة (1U)؟",o:["10 × 10 × 10 سم","1 × 1 × 1 متر","10 × 10 × 10 مم","30 × 30 × 30 سم"]},a:0},
{en:{q:"Why does every CubeSat need a battery?",o:["Solar panels do not work in space","Each orbit has an eclipse with no sunlight","Batteries are heavier, which helps stability","To charge phones"]},ar:{q:"ليه أي كيوبسات محتاج بطارية؟",o:["الخلايا الشمسية مش بتشتغل في الفضاء","كل لفة فيها خسوف من غير شمس","البطاري تقيلة وده بيساعد الاتزان","عشان نشحن موبايلات"]},a:1},
{en:{q:"What does the B-dot algorithm do?",o:["Finds point B on the map","Stops the satellite's tumble using magnetorquers","Boosts the signal","Balances the wheels"]},ar:{q:"خوارزمية B-dot بتعمل إيه؟",o:["بتدوّر على نقطة B على الخريطة","بتوقف لفّ القمر باستخدام الـmagnetorquers","بتقوي الإشارة","بتزن العجلات"]},a:1},
{en:{q:"Below about 600 km, what ends most CubeSat missions?",o:["Solar storms","Atmospheric drag pulling the satellite down","Running out of software","Moonlight"]},ar:{q:"تحت حوالي 600 كم، إيه اللي بيخلّص أغلب مهمات الكيوبسات؟",o:["العواصف الشمسية","سحب الغلاف الجوي للقمر لتحت","خلاص السوفتوير","ضوء القمر"]},a:1},
{en:{q:"Why do imaging CubeSats like Sun-synchronous orbits?",o:["The satellite never enters eclipse","Same local lighting on every pass","They are closer to the Sun","The radio works better"]},ar:{q:"ليه أقمار التصوير بتحب المدار المتزامن مع الشمس؟",o:["القمر مبيدخلش خسوف أبدًا","نفس الإضاءة المحلية في كل مرور","أقرب للشمس","الراديو بيشتغل أحسن"]},a:1}];

window.CSL=CSL;

/* ---------- mission designer ---------- */
const S={u:3,alt:450,pl:1,tx:2,duty:20};
const R=6371,MU=398600;
const LIFE=[[300,0.05],[400,1],[500,6],[600,25],[800,150]];
function life(h){
  if(h<=LIFE[0][0])return LIFE[0][1];
  for(let i=1;i<LIFE.length;i++){
    if(h<=LIFE[i][0]){
      const [h0,l0]=LIFE[i-1],[h1,l1]=LIFE[i];
      return Math.exp(Math.log(l0)+(Math.log(l1)-Math.log(l0))*(h-h0)/(h1-h0));
    }
  }
  return LIFE[LIFE.length-1][1];
}
function compute(){
  const a=R+S.alt;
  const T=2*Math.PI*Math.sqrt(a*a*a/MU)/60;           /* minutes */
  const e=Math.acos(Math.sqrt(1-(R/a)*(R/a)))/Math.PI; /* worst-case eclipse fraction */
  const gen=1361*0.30*(S.u*0.04)*0.35*(1-e);           /* avg W */
  const bus=1+0.3*(S.u-1);
  const use=bus+S.pl*S.duty/100+S.tx*0.10;             /* avg W, tx ~10% passes */
  const margin=gen>0?(gen-use)/gen*100:-100;
  const battNeed=use*(T*e/60);                          /* Wh per eclipse */
  const battCap=10*S.u*0.8;                             /* usable Wh at 80% DoD */
  return {T,e,gen,use,margin,battPct:battNeed/battCap*100,life:life(S.alt)};
}
function fmtLife(y){return y<1?Math.round(y*12)+" mo":y<10?y.toFixed(1)+" yr":Math.round(y)+" yr"}

function renderCubesat(){
  const root=document.getElementById("cubesatRoot");if(!root)return;
  root.innerHTML=`
  <section class="panel" id="csSim">
    <h2>${t("csSimTitle")}</h2><p class="hint">${t("csSimHint")}</p>
    <div class="presets" id="csSizes">${[1,2,3,6].map(u=>`<button type="button" data-u="${u}" class="${u===S.u?"on":""}">${u}U</button>`).join("")}</div>
    <div class="sliders">
      <label><span><b>${t("csAlt")}</b> <output id="csAltOut"></output></span><input type="range" id="csAlt" min="300" max="800" step="10" value="${S.alt}"></label>
      <label><span><b>${t("csPayload")}</b> <output id="csPlOut"></output></span><input type="range" id="csPl" min="0" max="5" step="0.1" value="${S.pl}"></label>
      <label><span><b>${t("csTx")}</b> <output id="csTxOut"></output></span><input type="range" id="csTx" min="0.5" max="5" step="0.1" value="${S.tx}"></label>
      <label><span><b>${t("csDuty")}</b> <output id="csDutyOut"></output></span><input type="range" id="csDuty" min="5" max="50" step="5" value="${S.duty}"></label>
    </div>
    <div class="readouts" id="csRead"></div>
    <div id="csStatus" class="cs-status"></div>
    <p class="note">${t("csNote")}</p>
  </section>
  <section class="panel"><h2>${t("csLessonsTitle")}</h2><div class="lessons" id="csLessons"></div></section>
  <section class="panel quiz-panel" id="quiz-cubesat"><h2 data-i18n="quizTitle"></h2><p class="hint" data-i18n="quizHint"></p><div class="quiz" data-area="cubesat"></div></section>`;
  mountAcc(document.getElementById("csLessons"),CSL,-1);
  const sec=root;
  $$("#csSizes button",sec).forEach(b=>b.addEventListener("click",()=>{
    S.u=+b.dataset.u;$$("#csSizes button",sec).forEach(x=>x.classList.toggle("on",x===b));update();
  }));
  const bind=(id,key,out,f)=>{const el=document.getElementById(id);el.addEventListener("input",()=>{S[key]=+el.value;update()})};
  bind("csAlt","alt");bind("csPl","pl");bind("csTx","tx");bind("csDuty","duty");
  function update(){
    document.getElementById("csAltOut").textContent=S.alt+" km";
    document.getElementById("csPlOut").textContent=S.pl.toFixed(1)+" W";
    document.getElementById("csTxOut").textContent=S.tx.toFixed(1)+" W";
    document.getElementById("csDutyOut").textContent=S.duty+"%";
    const r=compute();
    const row=(k,v)=>`<div><i>${k}</i><b>${v}</b></div>`;
    document.getElementById("csRead").innerHTML=
      row(t("csPeriod"),r.T.toFixed(1)+" min")+
      row(t("csEclipse"),(r.T*r.e).toFixed(1)+" min")+
      row(t("csGen"),r.gen.toFixed(1)+" W")+
      row(t("csUse"),r.use.toFixed(1)+" W")+
      row(t("csMargin"),(r.margin>0?"+":"")+r.margin.toFixed(0)+"%")+
      row(t("csBatt"),Math.min(r.battPct,999).toFixed(0)+"%")+
      row(t("csLife"),fmtLife(r.life));
    const st=document.getElementById("csStatus");
    const good=r.margin>=20&&r.battPct<=100,ok=r.margin>=0&&r.battPct<=100;
    st.style.borderInlineStart="4px solid "+(good?"#5ef0b8":ok?"#ffd479":"#ff9aa8");
    st.style.background=(good?"#5ef0b814":ok?"#ffd47914":"#ff9aa814");
    st.textContent=good?t("csGood"):ok?t("csTight"):t("csBad");
  }
  update();
  /* quiz panel strings + render */
  root.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(STR[LANG][k])el.textContent=STR[LANG][k]});
  if(typeof renderQuizzes==="function")renderQuizzes();
  if(typeof refreshDone==="function")refreshDone();
}
EXT_RENDER.push(renderCubesat);
renderCubesat();
})();
