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
  csSimTitle:"صمّم الكيوبسات الخاص بك",
  csSimHint:"اختر الحجم والمدار والحمولة، وانظر هل تُغلق ميزانية الطاقة أم لا.",
  csSize:"الحجم",csAlt:"ارتفاع المدار",csPayload:"قدرة الحمولة",csTx:"قدرة المرسل",csDuty:"نسبة تشغيل الحمولة",
  csPeriod:"الفترة المدارية",csEclipse:"الخسوف (أسوأ حالة)",csGen:"الطاقة المتولدة (متوسط)",csUse:"الطاقة المستهلكة (متوسط)",
  csMargin:"هامش الطاقة",csBatt:"استهلاك البطارية في الخسوف",csLife:"عمر المدار (تقريبي)",
  csGood:"ميزانية الطاقة تُغلق بهامش جيد ✓",
  csTight:"الميزانية تُغلق لكن على الحد. زد الهامش.",
  csBad:"الميزانية لا تُغلق: تستهلك أكثر مما تولّد ✗",
  csNote:"هذه الأرقام تقديرية للتعلم: المهمات الحقيقية تُغلق هذه الميزانيات بتحليل مفصل واختبارات.",
  csLessonsTitle:"دروس الكيوبسات"});

const CSL=[
{img:"cubesat",
 en:{title:"What is a CubeSat?",tag:"the 10 cm standard",body:"A CubeSat is a small satellite built from 10 × 10 × 10 cm units called U, and one unit (1U) weighs up to about 2 kg. The standard, started at Cal Poly and Stanford in 1999, fixed the size and the interface to the deployer, the box that pushes the satellites off the rocket. Anyone who follows the standard can buy a ride to space, and that is what opened satellites to universities and schools: missions that once cost millions now fit in a shoebox and a student budget."},
 ar:{title:"ما هو الكيوبسات؟",tag:"معيار الـ10 سم",body:"الكيوبسات قمر صناعي صغير مبني من وحدات 10 × 10 × 10 سم تسمى U، وتزن الوحدة الواحدة (1U) حتى نحو 2 كيلوغرام. بدأ هذا المعيار في جامعتي كال بولي وستانفورد سنة 1999، وثبّت المقاس وطريقة التوصيل مع الـ deployer ، وهو الصندوق الذي يقذف الأقمار من الصاروخ. وكل من يلتزم بالمعيار يستطيع أن يحجز رحلة إلى الفضاء، وهذا ما فتح الأقمار أمام الجامعات والمدارس: مهمات كانت تكلف ملايين صارت في علبة حذاء وبميزانية طلاب."}},
{en:{title:"Structure and sizes",tag:"1U to 6U",body:"CubeSats grow by stacking units: 1U, 2U, 3U and 6U are the common ones. The frame is usually aluminium, and four rails run along its edges; the rails are the only part that touches the deployer, sliding out of it like a drawer. Design rules say where the center of mass must sit and which faces may carry switches and connectors, so the satellite leaves the deployer cleanly without hitting the satellites next to it."},
 ar:{title:"الهيكل والأحجام",tag:"من 1U إلى 6U",body:"يكبر الكيوبسات بتكديس الوحدات: 1U و2U و3U و6U هي الأشهر. والهيكل غالبًا من الألومنيوم، وعلى أطرافه أربعة قضبان (rails) هي الجزء الوحيد الذي يلمس الـ deployer ، فينزلق منه كالدرج. وقواعد التصميم تحدد أين يجب أن يقع مركز الكتلة، وأي الأوجه يجوز أن تحمل المفاتيح والوصلات، ليخرج القمر بسلاسة دون أن يصطدم بالأقمار المجاورة."}},
{en:{title:"Subsystems overview",tag:"what is inside",body:"Almost every CubeSat carries the same organs. The onboard computer (OBC) runs the mission, the electrical power system (EPS) gathers and distributes energy, the attitude system (ADCS) points the satellite, the radio (COMMS) talks to Earth, and the payload does the actual mission. The structure and thermal control hold all of it together and keep it at a temperature it can survive."},
 ar:{title:"أنظمة القمر الصغير",tag:"ما في الداخل",body:"تقريبًا كل كيوبسات فيه الأعضاء نفسها. الحاسوب (OBC) يشغّل المهمة، ونظام الطاقة (EPS) يجمع الكهرباء ويوزعها، ونظام التوجيه (ADCS) يضبط اتجاه القمر، والراديو (COMMS) يخاطب الأرض، والحمولة (payload) تؤدي المهمة نفسها. والهيكل مع التحكم الحراري يجمع كل ذلك ويبقيه في حرارة يمكن العمل فيها."}},
{en:{title:"Power: panels and batteries",tag:"the energy budget",body:"Body-mounted solar cells convert about 30 percent of sunlight, and only the Sun-lit faces generate, so in most low orbits there is an eclipse each revolution where the battery carries the whole satellite alone (dawn-dusk Sun-synchronous orbits can avoid it). That is why design starts with an energy budget: average generation over an orbit must beat average consumption with margin, and the battery must cross the eclipse without draining below its safe depth of discharge. In low Earth orbit a Li-ion battery cycles thousands of times a year, so each cycle is usually kept shallow, about 10 to 40 percent of its capacity."},
 ar:{title:"الطاقة: الألواح والبطاريات",tag:"ميزانية الطاقة",body:"تحوّل الخلايا الشمسية على جسم القمر نحو 30% من ضوء الشمس، والأوجه التي في الظل لا تولّد شيئًا، ففي معظم المدارات المنخفضة يوجد كسوف في كل دورة تحمل فيه البطارية القمر كله وحدها (ومدارات الفجر والغروب المتزامنة مع الشمس قد تتجنبه). ولهذا يبدأ التصميم بميزانية طاقة: متوسط التوليد في الدورة يجب أن يتجاوز متوسط الاستهلاك بهامش، والبطارية يجب أن تعبر الكسوف دون أن تنزل تحت حد التفريغ الآمن. وفي المدار الأرضي المنخفض تدور بطارية الليثيوم أيون آلاف الدورات في السنة، لذلك يُبقى كل تفريغ ضحلًا عادةً، نحو 10% إلى 40% من سعتها."}},
{en:{title:"Orbits and lifetime",tag:"low Earth orbit",body:"CubeSats fly in low Earth orbit, roughly 300 to 800 km. Below about 600 km the thin upper atmosphere drags the satellite down: from 400 km a CubeSat may last months to a couple of years, while at 700 km it can stay up for decades. Sun-synchronous orbits keep the same local lighting on every pass, which cameras love, because photos of the same place are easy to compare. Rules now push operators to deorbit fast: in the US, the FCC requires low Earth orbit satellites launched after September 2024 to be disposed of within 5 years after the mission ends, instead of the older 25-year guideline."},
 ar:{title:"المدارات وعمر المهمة",tag:"المدار الأرضي المنخفض",body:"يطير الكيوبسات في المدار الأرضي المنخفض، تقريبًا من 300 إلى 800 كم. وتحت نحو 600 كم يسحب الغلاف الجوي الرقيق القمر إلى الأسفل: عند 400 كم قد يعيش الكيوبسات من أشهر إلى سنتين، وعند 700 كم قد يبقى عقودًا. والمدار المتزامن مع الشمس يحافظ على الإضاءة نفسها في كل مرور، وهذا ما تحبه الكاميرات، لأن صور المكان نفسه تسهل مقارنتها. والقواعد الآن تشدد على إنزال القمر من المدار بسرعة: ففي الولايات المتحدة تشترط هيئة الاتصالات الفيدرالية (FCC) على أقمار المدار الأرضي المنخفض التي تُطلق بعد سبتمبر 2024 أن تُتخلص منها خلال 5 سنوات من نهاية المهمة، بدلًا من الإرشاد القديم ومدته 25 سنة."}},
{key:"Attitude control (ADCS) — CubeSat",en:{title:"Attitude control (ADCS)",tag:"pointing",body:"Right after deployment the satellite tumbles, spinning with no control. Magnetorquers, coils that push against Earth's magnetic field, run a B-dot algorithm that watches how the field changes and brakes the spin using only a magnetometer. For fine pointing, reaction wheels spin up and the satellite rotates the other way, while sun sensors and magnetometers tell the computer where it is facing. Cameras and antennas usually need pointing within a degree or better."},
 ar:{title:"التحكم في الاتجاه (ADCS)",tag:"التوجيه",body:"أول ما يخرج القمر من الـ deployer يدور بلا سيطرة. والـ magnetorquers ، وهي ملفات تتنافر مع المجال المغناطيسي للأرض، تشغّل خوارزمية B-dot التي تراقب تغيّر المجال وتكبح الدوران باستخدام مقياس مغناطيسي فقط. وللتوجيه الدقيق تدور عجلات رد الفعل (reaction wheels) فيدور القمر بالعكس، وتخبر حساسات الشمس والمغناطيسية الحاسوب أين وجهه. والكاميرات والهوائيات غالبًا تحتاج توجيهًا في حدود درجة أو أقل."}},
{en:{title:"Communications",tag:"talking to Earth",body:"Most CubeSats start on UHF/VHF amateur bands: simple, cheap and licensed for education, but slow, a few kilobits per second. S-band transmitters reach megabits for imaging missions but cost more power and demand better pointing. A ground station sees the satellite for only a few minutes per pass, a few passes a day, so the link budget, how much signal actually arrives, decides how much data the mission can bring down."},
 ar:{title:"الاتصالات",tag:"الكلام مع الأرض",body:"تبدأ أغلب الكيوبسات على ترددات UHF/VHF للهواة: بسيطة ورخيصة ومرخّصة للتعليم، لكنها بطيئة، بضعة كيلوبت في الثانية. ومرسلات S-band تصل إلى ميغابت لمهمات التصوير، لكنها تكلف طاقة وتوجيهًا أدق. وترى محطة الأرض القمر دقائق معدودة في المرور، وبضع مرات في اليوم، فميزانية الوصلة، أي كم من الإشارة يصل فعلًا، هي ما يحدد كم من بيانات المهمة ستنزل."}},
{en:{title:"Onboard computer and software",tag:"the brain",body:"The OBC runs flight software organised in states: safe, idle, mission and downlink. Radiation can flip bits or hang the processor, so a hardware watchdog restarts it if it stops responding, and safe mode keeps the satellite alive and Sun-pointed while the team debugs from the ground. Critical code is kept small and tested far more than it is clever: in space, boring and proven beats smart."},
 ar:{title:"الحاسوب والبرمجيات",tag:"المخ",body:"يشغّل الـ OBC برمجيات الطيران مقسّمة إلى حالات: آمن، وخامل، ومهمة، وإرسال. والإشعاع قد يقلب بتات أو يعلّق المعالج، ولهذا يوجد حارس (watchdog) في العتاد يعيد التشغيل إن توقف المعالج، والوضع الآمن يُبقي القمر حيًا ومتجهًا نحو الشمس إلى أن يصلح الفريق المشكلة من الأرض. والشيفرة المهمة تُكتب صغيرة وتُختبر أكثر بكثير مما تُكتب بذكاء: في الفضاء، الممل المجرّب يغلب الذكي."}},
{en:{title:"Thermal design",tag:"not just cold",body:"Space is not simply cold: in sunlight the satellite bakes, in eclipse it freezes, and there is no air to carry heat away, only radiation and conduction. Passive control does most of the work: surface coatings choose how much Sun is absorbed and how much heat is radiated, and MLI blankets slow the swings. The battery is the most sensitive part, and it is usually kept near 0 to 20 °C."},
 ar:{title:"التصميم الحراري",tag:"ليس بردًا فقط",body:"الفضاء ليس باردًا دائمًا: في الشمس يسخن القمر، وفي الكسوف يتجمد، ولا يوجد هواء ينقل الحرارة، بل إشعاع وتوصيل فقط. والتحكم السلبي يؤدي أغلب العمل: طلاء الأسطح يحدد مقدار الشمس الممتص ومقدار الحرارة المشعّة، وبطانيات الـ MLI تبطئ التقلبات. والبطارية هي الأكثر حساسية، وتُبقى عادة قريبة من 0 إلى 20 درجة."}},
{en:{title:"From idea to launch",tag:"mission design",body:"A mission starts with one sentence: what should the satellite prove or measure? Requirements flow from that into a concept of operations, budgets for mass, power and data, each with margin, and then a test program: vibration to survive the rocket, thermal vacuum to survive orbit. Most CubeSats fly as rideshare passengers in deployers. Nayif-1, built by students in the UAE, flew exactly this path in 2017."},
 ar:{title:"من الفكرة إلى الإطلاق",tag:"تصميم المهمة",body:"تبدأ المهمة بجملة واحدة: ماذا يفترض بالقمر أن يثبت أو يقيس؟ ومنها تنزل المتطلبات إلى مفهوم التشغيل، وميزانيات للكتلة والطاقة والبيانات، كل واحدة بهامش، ثم برنامج اختبارات: اهتزاز لينجو من الصاروخ، وفراغ حراري لينجو من المدار. وأغلب الكيوبسات تطير كركاب إضافيين في deployers. ونايف-1، الذي بناه طلاب في الإمارات، طار بهذا الطريق نفسه سنة 2017."}}
];

if(typeof QUIZ!=="undefined")QUIZ.cubesat=[
{en:{q:"How big is one CubeSat unit (1U)?",o:["10 × 10 × 10 cm","1 × 1 × 1 m","10 × 10 × 10 mm","30 × 30 × 30 cm"]},ar:{q:"حجم وحدة الكيوبسات الواحدة (1U)؟",o:["10 × 10 × 10 سم","1 × 1 × 1 متر","10 × 10 × 10 مم","30 × 30 × 30 سم"]},a:0},
{en:{q:"Why does every CubeSat need a battery?",o:["Solar panels do not work in space","Each orbit has an eclipse with no sunlight","Batteries are heavier, which helps stability","To charge phones"]},ar:{q:"لماذا يحتاج أي كيوبسات إلى بطارية؟",o:["الخلايا الشمسية لا تعمل في الفضاء","كل لفة فيها خسوف من غير شمس","البطارية ثقيلة وهذا يساعد على الاتزان","لنشحن الهواتف"]},a:1},
{en:{q:"What does the B-dot algorithm do?",o:["Finds point B on the map","Stops the satellite's tumble using magnetorquers","Boosts the signal","Balances the wheels"]},ar:{q:"ماذا تفعل خوارزمية B-dot ؟",o:["تبحث عن النقطة B على الخريطة","توقف دوران القمر باستخدام الـ magnetorquers","تقوّي الإشارة","تزن العجلات"]},a:1},
{en:{q:"Below about 600 km, what ends most CubeSat missions?",o:["Solar storms","Atmospheric drag pulling the satellite down","Running out of software","Moonlight"]},ar:{q:"تحت نحو 600 كم، ما الذي ينهي أغلب مهمات الكيوبسات؟",o:["العواصف الشمسية","سحب الغلاف الجوي للقمر نحو الأسفل","انتهاء عمر البرمجيات","ضوء القمر"]},a:1},
{en:{q:"Why do imaging CubeSats like Sun-synchronous orbits?",o:["The satellite never enters eclipse","Same local lighting on every pass","They are closer to the Sun","The radio works better"]},ar:{q:"لماذا تفضّل أقمار التصوير المدار المتزامن مع الشمس؟",o:["القمر لا يدخل الخسوف أبدًا","نفس الإضاءة المحلية في كل مرور","أقرب للشمس","الراديو يعمل أفضل"]},a:1}];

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
  const battCap=10*S.u*0.4;                             /* usable Wh at 40% DoD (top of the usual 10-40% LEO range) */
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
