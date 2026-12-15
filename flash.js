/* Flashcards with spaced repetition (Leitner boxes 1-5, review after 1/3/7/16/35 days). "Got it" moves a card up a box, "Again" sends it back to box 1.
   Per-card state in localStorage nj-fcs-<track> ({index:[box,dueDay]}); nj-fc-<track> keeps the list of mastered cards (box 3+) for older code. */
(function(){
"use strict";
var D=document;
/* card: [qEN, aEN, qAR, aAR, kidQEN, kidAEN, kidQAR, kidAAR] */
var DECKS={
robotics:{c:"#56e4ff",en:"Robotics",ar:"الروبوتات",k:["Robot Workshop","ورشة الروبوت"],cards:[
["What does GPIO stand for?","General Purpose Input Output: pins a board can read or control.","ماذا يعني GPIO ؟","أطراف إدخال وإخراج عامة يستطيع المتحكم قراءتها أو التحكم بها.","What is a GPIO pin?","A little pin on the board that can turn things on or listen to a button.","ما هو طرف GPIO ؟","طرف صغير في اللوحة يشغّل الأشياء أو يستمع إلى زر."],
["Why does an LED need a resistor?","To limit the current so the LED does not burn out.","لماذا يحتاج LED إلى مقاومة؟","لتحدّ من التيار فلا يحترق الـ LED.","Why does an LED need a resistor?","It keeps the light from getting too much power and breaking.","لماذا يحتاج المصباح إلى مقاومة؟","لأنها تمنع وصول طاقة زائدة تُتلف المصباح."],
["What is Ohm's law?","V = I x R: voltage equals current times resistance.","ما قانون أوم؟","V = I × R: الجهد يساوي التيار مضروبًا في المقاومة.","What does a resistor do?","It slows the electricity down, like a narrow pipe slows water.","ماذا تفعل المقاومة؟","تبطّئ الكهرباء كما يبطّئ الأنبوب الضيق الماء."],
["What does PWM do?","It switches a pin on and off very fast; the on-time ratio acts like an analog level.","ماذا تفعل PWM ؟","تفتح الطرف وتغلقه بسرعة كبيرة، ونسبة زمن التشغيل تعمل كمستوى تماثلي.","How can a light get dimmer with code?","Blink it super fast. The longer it stays off, the dimmer it looks.","كيف نُخفّت الضوء بالكود؟","نجعله يومض بسرعة كبيرة. كلما طال إطفاؤه بدا أخفت."],
["What is a pull-up resistor?","It holds an input pin at HIGH until a button pulls it to ground.","ما مقاومة pull-up ؟","تُبقي طرف الإدخال على HIGH حتى يوصله الزر بالأرضي.","Why do buttons need help?","Without help the pin guesses. A small resistor tells it what to read.","لماذا يحتاج الزر إلى مساعدة؟","من دونها يخمّن الطرف. المقاومة الصغيرة تخبره بما يقرأ."],
["What is debouncing?","Ignoring the fast flicker of a real button for about 20 to 50 ms after a press.","ما هو debouncing ؟","تجاهل ارتعاش الزر الحقيقي السريع نحو 20 إلى 50 ملي ثانية بعد الضغطة.","Why can one press count as five?","The button shakes for a moment. We wait a tiny bit before counting.","لماذا قد تُحسب ضغطة واحدة خمسًا؟","لأن الزر يرتجف لحظة. ننتظر قليلًا قبل العدّ."],
["What do the P, I and D in PID mean?","P: push by the error now. I: fix the built-up error. D: calm things by watching how fast error changes.","ماذا تعني P وI وD في PID ؟","P: دفع بقدر الخطأ الآن. I: تصحيح الخطأ المتراكم. D: تهدئة بمراقبة سرعة تغيّر الخطأ.","How does a robot stay on target?","It checks how far it is, then fixes a little, again and again.","كيف يبقى الروبوت على الهدف؟","يفحص بعده عن الهدف ثم يصحّح قليلًا مرة بعد مرة."],
["What is the difference between = and == in Python?","= stores a value, == compares two values.","ما الفرق بين = و== في بايثون؟","= تخزّن قيمة، و== تقارن قيمتين.","What is a variable?","A box with a name where the computer keeps something.","ما المتغير؟","صندوق له اسم يحفظ فيه الحاسوب شيئًا."]]},
space:{c:"#ac8bff",en:"Space & Orbits",ar:"الفضاء والمدارات",k:["Planet Lab","معمل الكواكب"],cards:[
["Which orbit hovers over one spot on Earth?","Geostationary orbit (GEO), about 35,786 km up.","أي مدار يبقى فوق نقطة واحدة من الأرض؟","المدار الثابت بالنسبة للأرض GEO على ارتفاع نحو 35,786 كم.","Which satellite stays above the same place?","One very high up, where a trip around Earth takes a whole day.","أي قمر يبقى فوق المكان نفسه؟","قمر مرتفع جدًا تستغرق دورته حول الأرض يومًا كاملًا."],
["Does a higher orbit mean faster or slower?","Slower. Higher orbits have lower speed and a longer period.","هل المدار الأعلى أسرع أم أبطأ؟","أبطأ. المدارات الأعلى سرعتها أقل وزمنها أطول.","Is a high satellite fast or slow?","Slower. It has a longer way around and moves gently.","هل القمر العالي سريع أم بطيء؟","أبطأ. طريقه أطول ويتحرك بهدوء."],
["How long is one orbit of the ISS?","About 92 minutes, at roughly 400 km.","كم تستغرق دورة محطة الفضاء الدولية؟","نحو 92 دقيقة عند ارتفاع 400 كم تقريبًا.","How fast does the space station go around Earth?","One trip takes about an hour and a half.","ما سرعة دوران محطة الفضاء حول الأرض؟","الدورة الواحدة تستغرق نحو ساعة ونصف."],
["What is escape velocity from Earth?","About 11.2 km/s: enough to leave for good with no more fuel.","ما سرعة الإفلات من الأرض؟","نحو 11.2 كم/ث: تكفي للابتعاد نهائيًا دون وقود إضافي.","What speed lets a rocket leave Earth?","Super fast, about 11 kilometers every second.","ما السرعة التي تترك بها الصواريخ الأرض؟","سرعة كبيرة جدًا، نحو 11 كيلومترًا في الثانية."],
["How many satellites does a GPS fix need, and why?","Four: three for position and one to correct the receiver clock.","كم قمرًا يحتاج GPS لتحديد الموقع ولماذا؟","أربعة: ثلاثة للموقع وواحد لتصحيح ساعة المستقبِل.","How many satellites find you on a map?","Four. Three find where you are, one fixes the clock.","كم قمرًا يجد موقعك على الخريطة؟","أربعة. ثلاثة تجد مكانك وواحد يصحّح الساعة."],
["What is the Doppler shift?","The frequency change when a source and listener move closer or apart.","ما إزاحة دوبلر؟","تغيّر التردد حين يقترب المصدر والمستمع أو يبتعدان.","Why does an ambulance sound change?","It sounds higher coming closer and lower going away.","لماذا يتغيّر صوت سيارة الإسعاف؟","يبدو أحدّ عند الاقتراب وأخفض عند الابتعاد."],
["What is a CubeSat?","A small standard satellite built from 10 cm cubes called units (1U).","ما القمر الصغير CubeSat ؟","قمر صغير قياسي مبني من مكعبات 10 سم تسمى وحدات (1U).","What is a CubeSat?","A tiny satellite shaped like a box about as big as your hand.","ما القمر الصغير؟","قمر صناعي صغير على شكل صندوق بحجم كفّ اليد تقريبًا."],
["Why is space debris dangerous?","It flies at about 7 km/s, so even a paint fleck hits like a bullet.","لماذا حطام الفضاء خطير؟","يطير بنحو 7 كم/ث، فحتى رقاقة دهان تضرب كالرصاصة.","Why is space junk a problem?","It moves so fast that even a tiny piece can hurt a satellite.","لماذا خردة الفضاء مشكلة؟","تتحرك بسرعة كبيرة فيؤذي حتى جزء صغير القمر الصناعي."]]},
ai:{c:"#ffb23d",en:"AI",ar:"الذكاء الاصطناعي",k:["Smart Brain Lab","معمل العقل الذكي"],cards:[
["What is machine learning?","The computer finds the rules itself from examples, instead of a person writing them.","ما تعلّم الآلة؟","أن يجد الحاسوب القواعد بنفسه من الأمثلة بدل أن يكتبها إنسان.","How does a computer learn?","We show it many examples and it finds the pattern by itself.","كيف يتعلم الحاسوب؟","نُريه أمثلة كثيرة فيجد النمط بنفسه."],
["What is overfitting?","A model that memorised the training data and fails on new data.","ما هو overfitting ؟","نموذج حفظ بيانات التدريب ويفشل على بيانات جديدة.","Why is memorizing bad for a model?","It copies old examples but gets new ones wrong.","لماذا الحفظ سيئ للنموذج؟","ينسخ الأمثلة القديمة ويخطئ في الجديدة."],
["What does k mean in k-NN?","How many nearest neighbours vote on the answer.","ماذا تعني k في k-NN ؟","عدد أقرب الجيران الذين يصوّتون على الإجابة.","In k-NN, who decides the answer?","The closest neighbours vote.","في k-NN من يقرر الإجابة؟","أقرب الجيران يصوّتون."],
["What does a neuron do in a neural network?","Multiplies inputs by weights, adds them up, then applies an activation function.","ماذا تفعل الخلية العصبية في الشبكة؟","تضرب المدخلات في أوزان وتجمعها ثم تطبّق دالة تنشيط.","What is a neuron?","A tiny calculator that adds up its inputs and decides how strongly to answer.","ما الخلية العصبية؟","آلة حاسبة صغيرة تجمع مدخلاتها وتقرر قوة الإجابة."],
["Why test a model on data it has never seen?","To check that it really learned the idea, not just the examples.","لماذا نختبر النموذج على بيانات لم يرها؟","لنتأكد أنه فهم الفكرة فعلًا ولم يحفظ الأمثلة فقط.","Why give the model a new test?","To see if it understands, not only remembers.","لماذا نعطي النموذج اختبارًا جديدًا؟","لنرى هل يفهم وليس فقط يتذكر."],
["What is NumPy good for?","Fast maths on whole arrays of numbers at once, without loops.","فيمَ تفيد NumPy ؟","حسابات سريعة على مصفوفات أرقام كاملة دفعة واحدة دون حلقات.","What is a NumPy array?","A box that holds many numbers and works on all of them at once.","ما مصفوفة NumPy ؟","صندوق يحمل أرقامًا كثيرة ويعمل عليها كلها معًا."],
["Why is accuracy alone not enough?","If almost everything is normal, a lazy model can score high and still miss the rare important case.","لماذا لا تكفي الدقة وحدها؟","إذا كان أغلب البيانات عاديًا فقد يحصل نموذج كسول على درجة عالية ويفوّته الحالة النادرة المهمة.","Can a model be right 99 times and still be bad?","Yes, if it misses the one important case.","هل يصيب النموذج 99 مرة ويبقى سيئًا؟","نعم، إذا فاتته الحالة المهمة الوحيدة."],
["What does OpenCV do?","Lets a computer work with images: blur, find edges, detect colours, track movement.","ماذا تفعل OpenCV ؟","تتيح للحاسوب التعامل مع الصور: تمويه وإيجاد الحواف وكشف الألوان وتتبع الحركة.","What is a picture to a computer?","A grid of numbers. OpenCV can find colors and shapes in it.","ما الصورة عند الحاسوب؟","شبكة أرقام. تجد OpenCV فيها الألوان والأشكال."]]},
cubesat:{c:"#5ef0b8",en:"CubeSat",ar:"الأقمار الصغيرة",k:["Mini Satellite Lab","معمل القمر الصغير"],cards:[
["What is 1U in a CubeSat?","One unit: a 10 x 10 x 10 cm cube weighing about 1 to 1.3 kg.","ماذا تعني 1U في الكيوبسات؟","وحدة واحدة: مكعب 10 × 10 × 10 سم ووزنه نحو 1 إلى 1.3 كجم.","What is 1U?","One small cube, about as big as a Rubik's cube.","ما هي 1U؟","مكعب صغير بحجم مكعب روبيك تقريبًا."],
["Why are CubeSats cheap to launch?","The standard size lets many share one rocket.","لماذا إطلاق الكيوبسات رخيص؟","المقاس القياسي يسمح لكثير منها بمشاركة صاروخ واحد.","Why can schools launch CubeSats?","They are small and standard, so they share a rocket ride.","لماذا تستطيع المدارس إطلاق أقمار صغيرة؟","لأنها صغيرة وقياسية فتشارك في رحلة صاروخ واحد."],
["Why does a CubeSat need a battery?","Part of every orbit is in Earth's shadow, so it stores energy for the dark.","لماذا يحتاج الكيوبسات إلى بطارية؟","جزء من كل مدار في ظل الأرض فيخزّن الطاقة لوقت الظلام.","What does the battery do?","It saves sunshine energy for when the satellite is in shadow.","ماذا تفعل البطارية؟","تحفظ طاقة الشمس لوقت يكون فيه القمر في الظل."],
["What does ADCS do?","Controls the satellite's pointing, often with reaction wheels.","ماذا يفعل ADCS ؟","يتحكم في اتجاه القمر الصناعي، غالبًا بعجلات رد الفعل.","How does a satellite turn around?","A spinning wheel inside makes it turn the other way.","كيف يلتف القمر الصناعي؟","عجلة تدور بداخله تجعله يدور في الاتجاه المعاكس."],
["Why does a low-orbit CubeSat come back down?","Thin air drags on it, slowing it until it falls and burns up.","لماذا يهبط الكيوبسات من المدار المنخفض؟","الهواء الرقيق يعيقه فيبطئه حتى يسقط ويحترق.","Why do low satellites fall?","A tiny bit of air slows them down.","لماذا تسقط الأقمار المنخفضة؟","قليل من الهواء يبطئها."],
["Why is thermal design needed?","In sunlight it overheats and in shadow it freezes, and space has no air to carry heat away.","لماذا نحتاج إلى تصميم حراري؟","يسخن في الشمس ويتجمد في الظل، ولا هواء في الفضاء يحمل الحرارة.","Why do satellites need blankets?","To stay not too hot and not too cold.","لماذا تحتاج الأقمار إلى أغطية؟","لتبقى لا حارّة جدًا ولا باردة جدًا."],
["What is safe mode?","A software state where the satellite switches off extras and waits for help from Earth.","ما الوضع الآمن؟","حالة برمجية يغلق فيها القمر الأشياء الإضافية وينتظر المساعدة من الأرض.","What does a satellite do when something goes wrong?","It goes to safe mode and waits for help.","ماذا يفعل القمر حين يحدث خلل؟","يدخل الوضع الآمن وينتظر المساعدة."],
["Why does a CubeSat store data and send it later?","It can only talk to a ground station for a few minutes on each pass.","لماذا يخزّن الكيوبسات البيانات ويرسلها لاحقًا؟","لا يستطيع التحدث مع المحطة الأرضية إلا بضع دقائق في كل مرور.","When can a satellite talk to us?","Only when it flies over our station, for a few minutes.","متى يستطيع القمر الكلام معنا؟","فقط حين يمر فوق محطتنا، لبضع دقائق."]]},
rover:{c:"#ff7a5c",en:"Rovers",ar:"الروفرات",k:["Rover Garage","مرآب المركبات"],cards:[
["Why can't you drive a Mars rover live with a joystick?","Signals take minutes one way, so the rover must follow a plan and drive itself.","لماذا لا نقود روفر المريخ مباشرة بعصا تحكم؟","تستغرق الإشارة دقائق في الاتجاه الواحد، فيتبع الروفر خطة ويقود نفسه.","Why can't we steer a Mars rover live?","Messages to Mars take minutes, so we send a plan.","لماذا لا نقود روفر المريخ مباشرة؟","الرسائل إلى المريخ تستغرق دقائق، فنرسل خطة."],
["What is rocker-bogie?","A six-wheel suspension that keeps the body level while wheels climb rocks.","ما روكر-بوجي؟","نظام تعليق بست عجلات يُبقي الجسم مستويًا بينما تتسلق العجلات الصخور.","Why do Mars rovers have six wheels on arms?","So the body stays calm when a wheel climbs a rock.","لماذا لروفرات المريخ ست عجلات على أذرع؟","ليبقى الجسم هادئًا حين تتسلق عجلة صخرة."],
["What is the main danger for rover solar panels?","Dust covering the panels, plus long Martian nights.","ما أكبر خطر على ألواح الروفر الشمسية؟","الغبار الذي يغطي الألواح، إضافة إلى ليالي المريخ الطويلة.","What is the panels' enemy on Mars?","Dust that covers them.","ما عدو الألواح على المريخ؟","الغبار الذي يغطيها."],
["Why is there no GPS on Mars?","No navigation satellites orbit Mars, so rovers use wheel counts, cameras and landmarks.","لماذا لا يوجد GPS على المريخ؟","لا توجد أقمار ملاحة حول المريخ، فيستخدم الروفر عدّ العجلات والكاميرات والمعالم.","How does a rover know where it is?","It counts wheel turns and looks at landmarks.","كيف يعرف الروفر مكانه؟","يعدّ دورات العجلات وينظر إلى المعالم."],
["What does SLAM mean?","Simultaneous Localization and Mapping: build a map and find yourself on it at the same time.","ماذا تعني SLAM ؟","التحديد والرسم المتزامنان: بناء خريطة وتحديد موقعك عليها في الوقت نفسه.","What is SLAM?","Drawing a map while finding yourself on it.","ما SLAM ؟","رسم خريطة وإيجاد نفسك عليها في الوقت نفسه."],
["Teleoperation or autonomy: which is used when signals are slow?","Autonomy: the rover drives itself between commands.","أيهما يُستخدم حين تكون الإشارات بطيئة: التحكم عن بعد أم الاستقلالية؟","الاستقلالية: يقود الروفر نفسه بين الأوامر.","Who drives when messages are slow?","The rover drives itself, stopping if it sees danger.","من يقود حين تكون الرسائل بطيئة؟","الروفر يقود نفسه ويتوقف إذا رأى خطرًا."],
["What rover did the UAE build?","Rashid, built in Dubai and sent to the Moon.","أي روفر بنته الإمارات؟","راشد، صُنع في دبي وأُرسل إلى القمر.","Which rover was made in Dubai?","Rashid, which flew to the Moon.","أي روفر صُنع في دبي؟","راشد، الذي طار إلى القمر."],
["What does Perseverance do with rock samples?","Seals them in tubes to be collected on a future trip back to Earth.","ماذا يفعل بيرسيفيرانس بعينات الصخور؟","يغلقها في أنابيب لتُجمع في رحلة قادمة إلى الأرض.","Where do the rock samples go?","Into tubes, waiting for a trip back to Earth.","أين تذهب عينات الصخور؟","إلى أنابيب تنتظر رحلة إلى الأرض."]]}
};
var ORDER=["robotics","space","ai","cubesat","rover"];
/* "My mistakes": every quiz question answered wrong is added (append-only, max 80) as a card: question on the front, right answer on the back. */
var MK="nj-mistakes";
function mget(){try{var a=JSON.parse(localStorage.getItem(MK));return Array.isArray(a)?a:[]}catch(e){return[]}}
window.njMistake=function(q){try{if(!q||!q.en||!q.ar)return;var a=mget(),k=q.en.q;if(a.length>=80||a.some(function(x){return x[0]===k}))return;
 var ai=typeof q.a==="number"?q.a:(q.en.a|0);a.push([q.en.q,q.en.o[ai],q.ar.q,q.ar.o[ai]]);localStorage.setItem(MK,JSON.stringify(a))}catch(e){}};
function syncM(){var a=mget();DECKS.mistakes={c:"#ff8fab",en:"My mistakes",ar:"أخطائي",k:["My mistakes","أخطائي"],cards:a.map(function(x){return[x[0],x[1],x[2],x[3],x[0],x[1],x[2],x[3]]})}}
function deckIds(){syncM();return DECKS.mistakes.cards.length?ORDER.concat("mistakes"):ORDER}
function ar(){try{return localStorage.getItem("lab-lang")==="ar"}catch(e){return false}}
function kid(){try{return localStorage.getItem("nj-aud")==="kid"}catch(e){return false}}
function T(e,a){return ar()?a:e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function known(t){try{var a=JSON.parse(localStorage.getItem("nj-fc-"+t)||"[]");return Array.isArray(a)?a:[]}catch(e){return[]}}
function save(t,a){try{localStorage.setItem("nj-fc-"+t,JSON.stringify(a))}catch(e){}}
var INT=[0,1,3,7,16,35];
function today(){return Math.floor(Date.now()/864e5)}
function sget(t){var o=null;try{o=JSON.parse(localStorage.getItem("nj-fcs-"+t))}catch(e){}
 if(!o||typeof o!=="object"||Array.isArray(o)){o={};known(t).forEach(function(i){o[i]=[3,today()+INT[3]]})}  /* migrate old "known" cards */
 return o}
function sput(t,o){try{localStorage.setItem("nj-fcs-"+t,JSON.stringify(o))}catch(e){}
 var m=[];for(var k in o)if(o[k][0]>=3)m.push(+k);save(t,m)}
function dueList(t){var o=sget(t),d=today(),n=DECKS[t].cards.length,a=[];
 for(var i=0;i<n;i++){var c=o[i];if(!c)a.push([i,1e9]);else if(c[1]<=d)a.push([i,c[1]])}
 a.sort(function(x,y){return x[1]-y[1]});return a.map(function(x){return x[0]})}   /* overdue first, new cards last */
function dueAll(){return deckIds().reduce(function(s,t){return s+dueList(t).length},0)}
function nextDue(t){var o=sget(t),d=today(),m=null;for(var k in o)if(o[k][1]>d&&(m===null||o[k][1]<m))m=o[k][1];return m===null?null:m-d}
function txt(c,i){var k=kid(),a=ar();var base=a?2:0;return k?c[(a?6:4)+i]:c[base+i]}
function dname(t){var d=DECKS[t];return ar()?(kid()?d.k[1]:d.ar):(kid()?d.k[0]:d.en)}
var st={deck:null,i:0,flip:false,queue:[]};
function ov(){var o=D.getElementById("njFlash");if(!o){o=D.createElement("div");o.id="njFlash";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");D.body.appendChild(o)}o.dir=ar()?"rtl":"ltr";o.classList.add("on");return o}
function head(t){return '<div class="pf-h"><b>'+t+'</b><button type="button" class="pf-x" aria-label="'+T("Close","إغلاق")+'">\u00d7</button></div>'}
function menu(){
 var o=ov();
 o.innerHTML='<div class="pf-in">'+head(T("Flashcards","البطاقات"))+'<p class="fc-sub">'+T(kid()?"Flip a card, then tell Najm if you got it.":"Flip the card, then mark whether you knew it.",kid()?"اقلب البطاقة ثم أخبر نجم هل عرفتها.":"اقلب البطاقة ثم حدّد هل كنت تعرفها.")+'</p>'+
 deckIds().map(function(t){var d=DECKS[t],n=d.cards.length,g=known(t).length,du=dueList(t).length;return '<button type="button" class="fc-deck" style="--c:'+d.c+'" data-deck="'+t+'"><i>'+(t==="mistakes"?"✎":window.njLabArt?njLabArt(t):"")+'</i><span><b>'+esc(dname(t))+'</b><small>'+g+'/'+n+' '+T("mastered","متقنة")+' · '+(du?du+' '+T("to review","للمراجعة"):T("all reviewed","كلها مُراجَعة"))+'</small><u><s style="width:'+Math.round(100*g/n)+'%"></s></u></span></button>'}).join("")+
 '</div>';
}
function start(t){syncM();st.deck=t;st.queue=dueList(t).slice(0,12);st.total=st.queue.length;st.lapsed={};st.flip=false;card()}
function card(){
 var t=st.deck,d=DECKS[t],o=ov();
 if(!st.queue.length){var left=dueList(t).length,nd=nextDue(t);
  o.innerHTML='<div class="pf-in">'+head(esc(dname(t)))+'<div class="fc-done"><b>'+(st.total?T("Review done!","انتهت المراجعة!"):T("Nothing to review today","لا شيء للمراجعة اليوم"))+'</b><p>'+known(t).length+'/'+d.cards.length+' '+T("mastered","متقنة")+'</p><p>'+(left?left+' '+T("more cards are waiting. Take a short break, then continue.","بطاقات أخرى تنتظر. خذ استراحة قصيرة ثم تابع."):(nd?T("Your next review is in "+nd+(nd===1?" day":" days")+". Spacing the reviews is what moves it into long-term memory.","مراجعتك التالية بعد "+nd+(nd===1?" يوم":" أيام")+". المراجعة على فترات هي ما ينقل المعلومة إلى الذاكرة طويلة المدى."):""))+'</p></div>'+(left?'<button type="button" class="pf-btn" data-act="more">'+T("Continue","تابع")+'</button>':'')+'<button type="button" class="pf-btn" data-act="restart">'+T("Reset this deck","إعادة ضبط المجموعة")+'</button><button type="button" class="pf-btn" data-act="menu">'+T("Back to decks","العودة إلى المجموعات")+'</button></div>';return}
 var c=d.cards[st.queue[0]],n=d.cards.length;
 o.innerHTML='<div class="pf-in">'+head(esc(dname(t)))+'<p class="fc-sub">'+T("Card","بطاقة")+' '+(st.total-st.queue.length+1)+'/'+st.total+'</p>'+
 '<button type="button" class="fc-card'+(st.flip?' flip':'')+'" style="--c:'+d.c+'" data-act="flip" aria-live="polite"><span class="fc-f">'+esc(txt(c,0))+'<small>'+T("Tap to flip","اضغط للقلب")+'</small></span><span class="fc-b">'+esc(txt(c,1))+'</span></button>'+
 '<div class="fc-row"><button type="button" class="pf-btn fc-again" data-act="again">'+T("Again","مرة أخرى")+'</button><button type="button" class="pf-btn fc-got" data-act="got">'+T("Got it","عرفتها")+'</button></div></div>';
}
function close(){var o=D.getElementById("njFlash");if(o)o.classList.remove("on")}
D.addEventListener("click",function(e){var o=D.getElementById("njFlash");if(!o||!o.classList.contains("on"))return;var t=e.target;
 if(t===o||t.closest(".pf-x")){close();return}
 var b=t.closest("button");if(!b||!o.contains(b))return;
 if(b.dataset.deck){start(b.dataset.deck);return}
 var a=b.dataset.act;
 if(a==="flip"){st.flip=!st.flip;b.classList.toggle("flip",st.flip)}
 if(a==="got"){var i=st.queue.shift(),so=sget(st.deck),c=so[i]||[0,0],bx=st.lapsed[i]?1:Math.min(5,c[0]+1);so[i]=[bx,today()+INT[bx]];sput(st.deck,so);st.flip=false;card()}
 if(a==="again"){var j=st.queue.shift();st.lapsed[j]=1;var so2=sget(st.deck);so2[j]=[1,today()];sput(st.deck,so2);st.queue.push(j);st.flip=false;card()}
 if(a==="more")start(st.deck);
 if(a==="restart"){try{localStorage.removeItem("nj-fcs-"+st.deck)}catch(e){}save(st.deck,[]);start(st.deck)}
 if(a==="menu")menu();
});
D.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
window.njFlashOpen=menu;window.njFlashDue=dueAll;
})();
