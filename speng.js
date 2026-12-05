/* Space Engineering area: 8 lessons, rocket-equation lab, quiz. */
(function(){
"use strict";
Object.assign(STR.en,{areaSpeng:"Space Engineering",areaDescSpeng:"How spacecraft are designed, built and flown",
seLabTitle:"Try it: the rocket equation",seLabHint:"Slide the engine efficiency and the mass ratio, and watch the delta-v respond: every kilogram of structure costs speed.",
seIsp:"Specific impulse",seRatio:"Mass ratio (full / empty)",seDv:"Delta-v",seNeed:"Needed for low orbit",seVerdict1:"Enough for low Earth orbit",seVerdict0:"Not enough for orbit yet",
seNote:"Tsiolkovsky's rocket equation: delta-v equals the exhaust velocity times the natural log of the mass ratio. Reaching orbit takes about 7.8 km/s, plus losses, which is why rockets are mostly propellant.",
seLessonsTitle:"Lessons"});
Object.assign(STR.ar,{areaSpeng:"هندسة الفضاء",areaDescSpeng:"كيف تُصمَّم المركبات الفضائية وتُبنى وتُطلَق",
seLabTitle:"جرّب: معادلة الصاروخ",seLabHint:"حرّك كفاءة المحرك ونسبة الكتلة، وراقب استجابة الدلتا-في: كل كيلوغرام من الهيكل يكلّف سرعة.",
seIsp:"الدفع النوعي",seRatio:"نسبة الكتلة (ممتلئ / فارغ)",seDv:"دلتا-في",seNeed:"اللازم لمدار منخفض",seVerdict1:"يكفي لمدار أرضي منخفض",seVerdict0:"لا يكفي للمدار بعد",
seNote:"معادلة تسيولكوفسكي: الدلتا-في تساوي سرعة العادم مضروبة في اللوغاريتم الطبيعي لنسبة الكتلة. والوصول إلى المدار يتطلب نحو 7.8 كم/ث مع الفقد، ولهذا تكون الصواريخ وقودًا في معظمها.",
seLessonsTitle:"الدروس"});

const SPL=[
{en:{title:"What space engineering is",tag:"many disciplines, one spacecraft",body:"Space engineering is the art of making machines work in the harshest place we know: vacuum, radiation, wild temperature swings and no repair shop. It joins many disciplines, propulsion, structures, power, thermal, control and communications, into one design where every choice affects the others. The budget that rules them all is mass: every extra kilogram needs more propellant, which needs a bigger tank, which adds more mass. Good space engineers think in trade-offs, not in perfect parts."},
 ar:{title:"ما هندسة الفضاء",tag:"تخصصات كثيرة ومركبة واحدة",body:"هندسة الفضاء هي فن جعل الآلات تعمل في أقسى بيئة نعرفها: فراغ وإشعاع وتقلبات حرارة هائلة ولا ورشة إصلاح. وهي تجمع تخصصات كثيرة، الدفع والهياكل والطاقة والتحكم الحراري والتوجيه والاتصالات، في تصميم واحد يؤثر فيه كل اختيار في البقية. والميزانية التي تحكم الجميع هي الكتلة: كل كيلوغرام زيادة يحتاج وقودًا أكثر، فيحتاج خزانًا أكبر، فيزيد الكتلة أكثر. والمهندس الجيد يفكر بالموازنات لا بالأجزاء المثالية."}},
{en:{title:"Rockets and propulsion",tag:"throwing mass backwards",body:"A rocket moves by throwing mass backwards: action and reaction. How well it works is measured by specific impulse, the seconds one kilogram of propellant can push with its own weight. Chemical engines give huge thrust for minutes, around 450 seconds for the best hydrogen engines. Electric thrusters sip propellant at 2,000 seconds or more, but push as gently as a falling sheet of paper, so they suit long cruises, not launches. Tsiolkovsky's equation ties it together: your change in speed grows with exhaust velocity and with the logarithm of how much of your rocket is propellant."},
 ar:{title:"الصواريخ والدفع",tag:"نقذف الكتلة إلى الخلف",body:"يتحرك الصاروخ بقذف الكتلة إلى الخلف: فعل وردة فعل. وتُقاس كفاءته بالدفع النوعي، أي الثواني التي يستطيع فيها كيلوغرام واحد من الوقود أن يدفع بوزنه. وتعطي المحركات الكيميائية دفعًا هائلًا لدقائق، بنحو 450 ثانية لأفضل محركات الهيدروجين. أما الدفع الكهربائي فيرتشف الوقود عند ألفي ثانية أو أكثر، لكنه يدفع برقة ورقة ساقطة، لذلك يصلح للرحلات الطويلة لا للإطلاق. وتجمع معادلة تسيولكوفسكي كل ذلك: تغير سرعتك يزيد مع سرعة العادم ومع لوغاريتم كمية الوقود في صاروخك."}},
{en:{title:"Structures and materials",tag:"light, strong, survivable",body:"A spacecraft structure must survive the shaking of launch, hold its shape to a fraction of a millimetre, and weigh almost nothing. Aluminium alloys do most of the work; carbon-fibre composites save mass where stiffness matters, and titanium appears where heat or stress concentrates. Engineers test everything twice: once by analysis, once on a shaker table that recreates the rocket's roar. The dream number is the mass fraction: on the best stages, over 90 percent of the weight is propellant and only the rest is hardware."},
 ar:{title:"الهياكل والمواد",tag:"خفيفة وقوية وتنجو",body:"يجب أن يتحمل هيكل المركبة اهتزاز الإطلاق، وأن يحفظ شكله ضمن أجزاء المليمتر، وأن يكون شبه عديم الوزن. وتقوم سبائك الألمنيوم بمعظم العمل، وتوفّر مركبات ألياف الكربون الكتلة حيث تهم الصلابة، ويظهر التيتانيوم حيث تتركز الحرارة أو الإجهاد. ويختبر المهندسون كل شيء مرتين: مرة بالتحليل ومرة على طاولة اهتزاز تحاكي هدير الصاروخ. والرقم الحلم هو النسبة الكتلية: في أفضل المراحل يكون أكثر من 90 بالمئة من الوزن وقودًا والباقي فقط عتادًا."}},
{en:{title:"Power systems",tag:"sunlight, batteries, and budgets",body:"Most spacecraft live on sunlight: solar arrays turn it into electricity, and batteries carry the craft through eclipse. The power budget is as strict as the mass budget; every instrument, heater and transmitter draws from the same pool. Near Earth the Sun gives about 1,360 watts per square metre, but at Jupiter that falls to about 50, which is why distant probes like Voyager run on nuclear sources instead. Power decides what a spacecraft can do, when, and for how long."},
 ar:{title:"أنظمة الطاقة",tag:"شمس وبطاريات وميزانيات",body:"تعيش معظم المركبات الفضائية على ضوء الشمس: تحوّله الألواح الشمسية إلى كهرباء، وتحمل البطاريات المركبة خلال الخسوف. وميزانية الطاقة صارمة كميزانية الكتلة؛ فكل جهاز وسخان وجهاز إرسال يصرف من الحوض نفسه. وقرب الأرض تعطي الشمس نحو 1360 واطًا لكل متر مربع، لكنها عند المشتري تهبط إلى نحو 50 واطًا، ولهذا تعمل المسابير البعيدة مثل فوياجر بمصادر نووية بدلًا منها. الطاقة هي التي تقرر ماذا تستطيع المركبة أن تفعل ومتى وإلى متى."}},
{en:{title:"Thermal control",tag:"two hundred degrees apart",body:"In orbit, sunlight can heat a panel past 120 degrees Celsius while shadow drops another to minus 100, on the same spacecraft at the same time. With no air to carry heat away, everything moves by conduction and radiation. Engineers paint surfaces, wrap the craft in multilayer insulation blankets, run heat pipes to the cold side, and switch on heaters to keep batteries warm. Thermal control has no moving parts and no software, yet getting it wrong kills missions as surely as any engine failure."},
 ar:{title:"التحكم الحراري",tag:"مئتا درجة فرقًا",body:"في المدار قد تسخن الشمس لوحًا فوق 120 درجة مئوية بينما يهبط آخر في الظل إلى 100 تحت الصفر، على المركبة نفسها وفي اللحظة نفسها. وبلا هواء ينقل الحرارة، تنتقل كل الطاقة بالتوصيل والإشعاع. فيطلي المهندسون الأسطح، ويلفّون المركبة ببطانيات عزل متعددة الطبقات، ويمررون أنابيب حرارة إلى الجانب البارد، ويشغّلون السخانات لتبقى البطاريات دافئة. والتحكم الحراري بلا أجزاء متحركة وبلا برمجيات، ومع ذلك فإن إفساده يقتل المهمات كما يقتلها أي عطل في المحرك."}},
{en:{title:"Attitude determination and control",tag:"pointing is everything",body:"A spacecraft that cannot point is a very expensive rock. Star trackers and gyroscopes work out which way it faces, then reaction wheels spin up to turn it without using propellant; small thrusters desaturate the wheels when they reach their limits. Pointing matters everywhere: cameras must aim at the planet, antennas at the ground station, solar arrays at the Sun. Good attitude control holds a spacecraft steadier than you can hold your hand, sometimes to a fraction of an arcsecond."},
 ar:{title:"تحديد الاتجاه والتحكم فيه",tag:"التوجيه هو كل شيء",body:"المركبة التي لا تستطيع توجيه نفسها صخرة غالية الثمن. تحدد متتبعات النجوم والجيروسكوبات وجهتها، ثم تدور عجلات رد الفعل لتديرها دون وقود؛ وتفرّغ محركات صغيرة العجلات عندما تبلغ حدودها. والتوجيه مهم في كل مكان: يجب أن تصوّب الكاميرات نحو الكوكب، والهوائيات نحو المحطة الأرضية، والألواح الشمسية نحو الشمس. والتحكم الجيد يثبّت المركبة أثبت من يدك، أحيانًا إلى جزء من ثانية قوسية."}},
{en:{title:"Communications and ground stations",tag:"a whisper across the void",body:"A mission's data comes home as a whisper: by the time a probe's signal crosses billions of kilometres, less than a trillionth of its power arrives. Parabolic dishes catch it, on the spacecraft and in ground networks like NASA's Deep Space Network, whose 70-metre antennas listen from three continents so one always faces the craft. Higher frequencies carry more data but demand sharper pointing; laser links now promise ten times the rate of radio. Everything a mission learns is worthless until this link delivers it."},
 ar:{title:"الاتصالات والمحطات الأرضية",tag:"همسة عبر الفراغ",body:"تصل بيانات المهمة همسة: حين يعبر إرسال المسبار مليارات الكيلومترات لا يصل منه إلا أقل من جزء من تريليون جزء. تلتقطه الصحون المكافئة، على المركبة وفي الشبكات الأرضية مثل شبكة الفضاء العميق التابعة لناسا، التي تستمع هوائياتها بقطر 70 مترًا من ثلاث قارات لتواجه واحدة منها المركبة دائمًا. والترددات الأعلى تحمل بيانات أكثر لكنها تتطلب توجيهًا أدق؛ وتَعِد الوصلات الليزرية الآن بعشرة أضعاف معدل الراديو. وكل ما تتعلمه المهمة لا قيمة له حتى توصله هذه الوصلة."}},
{en:{title:"Designing a mission",tag:"from question to spacecraft",body:"Every mission starts with a question, not a machine: what do we want to learn, and what must we measure to learn it? From there flow the orbit, the instruments, the power and data budgets, the launch vehicle, and the cost. Designs pass through reviews, concept, preliminary, critical, where independent engineers try to break them. Then comes assembly, testing on Earth as if it were space, launch, and operations. The UAE's Hope Probe took this road to Mars in 2020, and its successor missions are being designed in Dubai right now."},
 ar:{title:"تصميم مهمة فضائية",tag:"من سؤال إلى مركبة",body:"تبدأ كل مهمة بسؤال لا بآلة: ماذا نريد أن نتعلم، وماذا يجب أن نقيس لنتعلمه؟ ومن هناك تأتي المدار والأجهزة وميزانيتا الطاقة والبيانات ومركبة الإطلاق والكلفة. وتمر التصاميم بمراجعات، المفهوم ثم الأولي ثم الحرج، حيث يحاول مهندسون مستقلون كسرها. ثم يأتي التجميع والاختبار على الأرض كأنها الفضاء، فالإطلاق، فالتشغيل. وقد سلك مسبار الأمل الإماراتي هذا الطريق إلى المريخ سنة 2020، وتُصمَّم مهماته التالية في دبي الآن."}}];
window.SPL=SPL;

const SPQ=[
{en:{q:"The rocket equation says delta-v grows with…",o:["exhaust velocity and the log of the mass ratio","the rocket's height","the launch site's latitude only","the number of fins"],a:0},
 ar:{q:"تقول معادلة الصاروخ إن الدلتا-في تزيد مع…",o:["سرعة العادم ولوغاريتم نسبة الكتلة","طول الصاروخ","خط عرض موقع الإطلاق فقط","عدد الزعانف"],a:0}},
{en:{q:"Why do distant probes like Voyager use nuclear power?",o:["Sunlight at Jupiter is about 50 W/m²","Nuclear fuel is lighter than wires","Solar panels freeze solid","Radio signals need it"],a:0},
 ar:{q:"لماذا تستخدم المسابير البعيدة مثل فوياجر الطاقة النووية؟",o:["لأن ضوء الشمس عند المشتري نحو 50 واطًا/م²","لأن الوقود النووي أخف من الأسلاك","لأن الألواح الشمسية تتجمد","لأن إشارات الراديو تحتاج ذلك"],a:0}},
{en:{q:"Reaction wheels turn a spacecraft by…",o:["spinning up to trade angular momentum","firing the main engine","dragging in the atmosphere","pushing on the ground"],a:0},
 ar:{q:"تدير عجلات رد الفعل المركبة عبر…",o:["الدوران المتسارع لتبادل العزم الزاوي","إطلاق المحرك الرئيسي","الاحتكاك بالغلاف الجوي","الدفع على الأرض"],a:0}},
{en:{q:"The Deep Space Network has antennas on three continents so that…",o:["one always faces the spacecraft as Earth turns","they can triangulate rain","each uses a different fuel","they share solar power"],a:0},
 ar:{q:"لشبكة الفضاء العميق هوائيات في ثلاث قارات كي…",o:["تواجه إحداها المركبة دائمًا مع دوران الأرض","تقيس المطر بالتثليث","تستخدم كل منها وقودًا مختلفًا","تتقاسم الطاقة الشمسية"],a:0}},
{en:{q:"A mission design begins with…",o:["a science question","the paint color","the rocket's name","the launch date"],a:0},
 ar:{q:"يبدأ تصميم المهمة بـ…",o:["سؤال علمي","لون الطلاء","اسم الصاروخ","موعد الإطلاق"],a:0}}];
if(typeof QUIZ!=="undefined")QUIZ.speng=SPQ;

/* ---------- rocket equation calculator ---------- */
const SE={isp:350,r:6};
function renderSpeng(){
  const root=document.getElementById("spengRoot");if(!root)return;
  root.innerHTML=`
  <section class="panel" id="seLab">
    <h2>${t("seLabTitle")}</h2><p class="hint">${t("seLabHint")}</p>
    <div class="sliders">
      <label><span><b>${t("seIsp")}</b> <output id="seIspOut"></output></span><input type="range" id="seIsp" min="200" max="460" step="5" value="${SE.isp}"></label>
      <label><span><b>${t("seRatio")}</b> <output id="seROut"></output></span><input type="range" id="seR" min="1.5" max="15" step="0.1" value="${SE.r}"></label>
    </div>
    <svg id="seViz" viewBox="0 0 320 200" style="width:100%;max-width:520px;display:block;margin:8px auto" aria-hidden="true">
      <rect width="320" height="200" fill="#050a1e" rx="12"/>
      <g id="seRkt" transform="translate(160 110)">
        <path d="M0 -70 C 12 -40 12 20 8 46 L -8 46 C -12 20 -12 -40 0 -70 Z" fill="#e8edf5" stroke="#9db8d8" stroke-width="1.5"/>
        <path d="M0 -70 C 6 -56 8 -44 8 -34 L -8 -34 C -8 -44 -6 -56 0 -70 Z" fill="#ff9d5c"/>
        <circle cx="0" cy="-16" r="6" fill="#0b1530" stroke="#56e4ff" stroke-width="1.5"/>
        <path d="M-8 46 L -18 66 L -8 60 Z" fill="#ff9d5c"/>
        <path d="M8 46 L 18 66 L 8 60 Z" fill="#ff9d5c"/>
        <path id="seFlame" d="M0 50 C 6 62 6 74 0 86 C -6 74 -6 62 0 50 Z" fill="#ffd479" opacity=".9"/>
      </g>
      <rect x="24" y="170" width="272" height="8" rx="4" fill="#16264d"/>
      <rect id="seBar" x="24" y="170" width="0" height="8" rx="4" fill="#5cf2a0"/>
    </svg>
    <div class="readouts" id="seRead"></div>
    <p class="note">${t("seNote")}</p>
  </section>
  <section class="panel"><h2>${t("seLessonsTitle")}</h2><div class="lessons" id="seLessons"></div></section>
  <section class="panel quiz-panel" id="quiz-speng"><h2 data-i18n="quizTitle"></h2><p class="hint" data-i18n="quizHint"></p><div class="quiz" data-area="speng"></div></section>`;
  mountAcc(document.getElementById("seLessons"),SPL,-1);
  const i1=document.getElementById("seIsp"),i2=document.getElementById("seR");
  i1.addEventListener("input",()=>{SE.isp=+i1.value;update()});
  i2.addEventListener("input",()=>{SE.r=+i2.value;update()});
  function update(){
    const dv=9.81*SE.isp*Math.log(SE.r)/1000,need=7.8,ok=dv>=need;
    document.getElementById("seIspOut").textContent=SE.isp+" s";
    document.getElementById("seROut").textContent=SE.r.toFixed(1);
    const row=(k,val)=>`<div><i>${k}</i><b>${val}</b></div>`;
    document.getElementById("seRead").innerHTML=
      row(t("seDv"),dv.toFixed(2)+" km/s")+row(t("seNeed"),need+" km/s")+row("",t(ok?"seVerdict1":"seVerdict0"));
    const w=272*Math.min(1,dv/12);
    const bar=document.getElementById("seBar");
    bar.setAttribute("width",w);
    bar.setAttribute("fill",ok?"#5cf2a0":"#ff9d5c");
    document.getElementById("seFlame").setAttribute("transform","scale(1 "+(0.5+SE.r/15)+")");
  }
  update();
  root.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(STR[LANG][k])el.textContent=STR[LANG][k]});
  if(typeof renderQuizzes==="function")renderQuizzes();
  if(typeof refreshDone==="function")refreshDone();
}
EXT_RENDER.push(renderSpeng);
renderSpeng();
})();
