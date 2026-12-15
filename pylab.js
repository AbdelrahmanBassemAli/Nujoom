/* Code Lab: run real Python in the browser (Pyodide in a Web Worker, see pyworker.js), with 12 auto-checked space and robotics challenges.
   Entry points: window.njPyLab.open(), the "Code Lab" hero button, the banner in the Labs screen, and the #codelab link.
   Progress lives in localStorage "nj-pylab". Your code never leaves the device. */
(function(){
"use strict";
if(typeof document==="undefined")return;
/* Where the Python engine is loaded from. Default: pinned public CDN copy.
   To self-host (recommended for schools): copy the Pyodide v0.26.4 "full" files to  pyodide/v0.26.4/full/  and set PY_BASE to that relative path. */
var PY_VER="v0.26.4";
var PY_BASE="https://cdn.jsdelivr.net/pyodide/"+PY_VER+"/full/";
/* Fallback mirrors for the full Pyodide engine: if one CDN is blocked/slow, try the next
   automatically in the background. The vendored same-origin Skulpt engine (see pyworker.js)
   is ready instantly either way, so Code Lab works even if every CDN below is blocked. */
var PY_BASES=[PY_BASE,
 "https://fastly.jsdelivr.net/pyodide/"+PY_VER+"/full/",
 "https://gcore.jsdelivr.net/pyodide/"+PY_VER+"/full/",
 "https://testingcf.jsdelivr.net/pyodide/"+PY_VER+"/full/",
 "https://cdn.jsdelivr.net/npm/pyodide@0.26.4/",
 "https://unpkg.com/pyodide@0.26.4/"];
var pyBaseIdx=0, pyDone=false;
var RUN_LIMIT_MS=6000, LOAD_LIMIT_MS=30000;
var KEY="nj-pylab";

function isAr(){try{return LANG==="ar"}catch(e){return false}}
function T(en,ar){return isAr()?ar:en}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}

/* tests: [label EN, label AR, python expression]. "out" is everything the program printed. */
var CH=[
{id:"hello",lv:1,t:["Hello, Mission Control","ألو مركز التحكم"],
 task:["Make the computer greet Mission Control. Print exactly: Hello, Mission Control","اجعل الحاسوب يحيّي مركز التحكم. اطبع بالضبط: Hello, Mission Control"],
 start:'# print() shows text on the screen\n',
 hint:['Put the words inside quotes: print("...")','ضع الكلمات بين علامتي اقتباس: print("...")'],
 sol:'print("Hello, Mission Control")',
 tests:[["Prints the greeting","يطبع التحية",'out.strip()=="Hello, Mission Control"']]},
{id:"countdown",lv:1,t:["Countdown","العدّ التنازلي"],
 task:["Print 5, 4, 3, 2, 1, each on its own line, then Liftoff! Use a loop.","اطبع 5 ثم 4 ثم 3 ثم 2 ثم 1، كل رقم في سطر، ثم Liftoff! استخدم حلقة تكرار."],
 start:'for n in range(5, 0, -1):\n    # print n here\n    pass\n\n# now print Liftoff!\n',
 hint:['range(5, 0, -1) counts down. Inside the loop write print(n).','range(5, 0, -1) تعدّ تنازلياً. داخل الحلقة اكتب print(n).'],
 sol:'for n in range(5, 0, -1):\n    print(n)\nprint("Liftoff!")',
 tests:[["Prints 5 4 3 2 1 Liftoff!","يطبع 5 4 3 2 1 Liftoff!",'out.split()==["5","4","3","2","1","Liftoff!"]'],["Each on its own line","كل واحد في سطر",'out.strip().count("\\n")==5']]},
{id:"fuel",lv:1,t:["Fuel check","فحص الوقود"],
 task:["Write fuel_status(percent). It returns \"LOW\" when percent is below 30, otherwise \"OK\".","اكتب الدالة fuel_status(percent). تُرجع \"LOW\" إذا كانت النسبة أقل من 30، وإلا فـ \"OK\"."],
 start:'def fuel_status(percent):\n    # return "LOW" or "OK"\n    pass\n',
 hint:['Use if percent < 30: return "LOW"  then  return "OK".','استخدم if percent < 30: return "LOW"  ثم  return "OK".'],
 sol:'def fuel_status(percent):\n    if percent < 30:\n        return "LOW"\n    return "OK"',
 tests:[["80% is OK","80% جيد",'fuel_status(80)=="OK"'],["10% is LOW","10% منخفض",'fuel_status(10)=="LOW"'],["30% is OK","30% جيد",'fuel_status(30)=="OK"']]},
{id:"mars",lv:1,t:["Weight on Mars","الوزن على المريخ"],
 task:["Gravity on Mars is 0.38 of Earth's. Write mars_weight(kg) that returns the weight you feel on Mars.","جاذبية المريخ 0.38 من جاذبية الأرض. اكتب الدالة mars_weight(kg) لتُرجع الوزن الذي تشعر به على المريخ."],
 start:'def mars_weight(kg):\n    return 0\n',
 hint:['Multiply the weight by 0.38.','اضرب الوزن في 0.38.'],
 sol:'def mars_weight(kg):\n    return kg * 0.38',
 tests:[["100 kg weighs like 38 kg on Earth","كتلة 100 كغ وزنها على المريخ كوزن 38 كغ على الأرض",'abs(mars_weight(100)-38)<0.01'],["70 kg weighs like 26.6 kg on Earth","كتلة 70 كغ وزنها على المريخ كوزن 26.6 كغ على الأرض",'abs(mars_weight(70)-26.6)<0.01']]},
{id:"speed",lv:2,t:["Orbit speed","سرعة المدار"],
 task:["A satellite on a circular orbit moves at v = sqrt(MU / r), with r measured from Earth's centre in km. Finish circular_speed(r_km). The result is in km/s.","القمر الصناعي في مدار دائري يتحرك بسرعة v = sqrt(MU / r) حيث r من مركز الأرض بالكيلومتر. أكمل الدالة circular_speed(r_km). الناتج بالكيلومتر في الثانية."],
 start:'import math\nMU = 398600  # km^3/s^2 for Earth\n\ndef circular_speed(r_km):\n    return 0\n',
 hint:['math.sqrt(MU / r_km)','math.sqrt(MU / r_km)'],
 sol:'import math\nMU = 398600\n\ndef circular_speed(r_km):\n    return math.sqrt(MU / r_km)',
 tests:[["ISS (6778 km) is about 7.67 km/s","المحطة (6778 كم) نحو 7.67 كم/ث",'abs(circular_speed(6778)-7.67)<0.01'],["GEO (42164 km) is about 3.07 km/s","المدار الثابت (42164 كم) نحو 3.07 كم/ث",'abs(circular_speed(42164)-3.07)<0.01']]},
{id:"period",lv:2,t:["How long is one orbit?","كم تستغرق دورة واحدة؟"],
 task:["The orbital period is T = 2 * pi * sqrt(r^3 / MU) seconds. Write period_minutes(r_km) that returns minutes.","زمن الدورة T = 2 * pi * sqrt(r^3 / MU) بالثواني. اكتب period_minutes(r_km) لتُرجع الدقائق."],
 start:'import math\nMU = 398600\n\ndef period_minutes(r_km):\n    return 0\n',
 hint:['Compute seconds first, then divide by 60. r_km ** 3 is r cubed.','احسب الثواني أولاً ثم اقسم على 60. r_km ** 3 تعني المكعب.'],
 sol:'import math\nMU = 398600\n\ndef period_minutes(r_km):\n    seconds = 2 * math.pi * math.sqrt(r_km ** 3 / MU)\n    return seconds / 60',
 tests:[["ISS orbits in about 92.6 min","المحطة تدور في نحو 92.6 دقيقة",'abs(period_minutes(6778)-92.56)<0.1'],["GEO takes about 23.9 hours","المدار الثابت نحو 23.9 ساعة",'abs(period_minutes(42164)/60-23.93)<0.05']]},
{id:"total",lv:2,t:["Rover trip meter","عدّاد رحلة المركبة"],
 task:["A rover drives several legs (in km). Write total_distance(legs) that adds them up. An empty list gives 0.","تقطع المركبة عدة مراحل بالكيلومتر. اكتب total_distance(legs) لتجمعها. القائمة الفارغة تعطي 0."],
 start:'def total_distance(legs):\n    return 0\n',
 hint:['Use a loop with a running total, or the built-in sum().','استخدم حلقة مع مجموع متراكم، أو الدالة sum().'],
 sol:'def total_distance(legs):\n    return sum(legs)',
 tests:[["[1.5, 2, 0.5] gives 4","[1.5, 2, 0.5] تعطي 4",'total_distance([1.5,2,0.5])==4'],["[] gives 0","[] تعطي 0",'total_distance([])==0']]},
{id:"close",lv:2,t:["Obstacle sensor","حسّاس العوائق"],
 task:["A distance sensor gives readings in cm. Write count_close(readings, limit=20) that counts how many readings are below the limit.","يعطي حسّاس المسافة قراءات بالسنتيمتر. اكتب count_close(readings, limit=20) لتعدّ كم قراءة أقل من الحد."],
 start:'def count_close(readings, limit=20):\n    return 0\n',
 hint:['Start count = 0, loop over readings, add 1 when r < limit.','ابدأ بـ count = 0 ثم مرّ على القراءات وأضف 1 عندما r < limit.'],
 sol:'def count_close(readings, limit=20):\n    count = 0\n    for r in readings:\n        if r < limit:\n            count += 1\n    return count',
 tests:[["[35,12,50,8,19,20] has 3 close","[35,12,50,8,19,20] فيها 3 قريبة",'count_close([35,12,50,8,19,20])==3'],["A custom limit works","الحد المخصص يعمل",'count_close([5,15,25],10)==1']]},
{id:"distance",lv:3,t:["Distance between two points","المسافة بين نقطتين"],
 task:["Write distance(a, b) for two points like (x, y). Use the Pythagorean theorem.","اكتب distance(a, b) لنقطتين مثل (x, y) باستخدام نظرية فيثاغورس."],
 start:'import math\n\ndef distance(a, b):\n    return 0\n',
 hint:['dx = b[0] - a[0], dy = b[1] - a[1], then math.sqrt(dx*dx + dy*dy).','dx = b[0] - a[0] و dy = b[1] - a[1] ثم math.sqrt(dx*dx + dy*dy).'],
 sol:'import math\n\ndef distance(a, b):\n    dx = b[0] - a[0]\n    dy = b[1] - a[1]\n    return math.sqrt(dx * dx + dy * dy)',
 tests:[["(0,0) to (3,4) is 5","من (0,0) إلى (3,4) = 5",'distance((0,0),(3,4))==5'],["(1,1) to (4,5) is 5","من (1,1) إلى (4,5) = 5",'abs(distance((1,1),(4,5))-5)<1e-9']]},
{id:"pseudo",lv:3,t:["GNSS: how far is the satellite?","الملاحة: كم يبعد القمر؟"],
 task:["A GNSS satellite stamps the time it sends a signal. The distance is  speed of light x travel time. Write pseudorange_km(t_sent, t_received) with c = 299792.458 km/s.","يسجّل قمر الملاحة وقت إرسال الإشارة. المسافة = سرعة الضوء × زمن الرحلة. اكتب pseudorange_km(t_sent, t_received) مع c = 299792.458 كم/ث."],
 start:'C = 299792.458  # km/s\n\ndef pseudorange_km(t_sent, t_received):\n    return 0\n',
 hint:['(t_received - t_sent) is the travel time. Multiply by C.','(t_received - t_sent) هو زمن الرحلة. اضربه في C.'],
 sol:'C = 299792.458\n\ndef pseudorange_km(t_sent, t_received):\n    return C * (t_received - t_sent)',
 tests:[["0.07 s of travel is about 20985 km","رحلة 0.07 ثانية نحو 20985 كم",'abs(pseudorange_km(0,0.07)-20985.47)<0.1'],["Works with any start time","تعمل مع أي وقت بداية",'abs(pseudorange_km(10,10.07)-20985.47)<0.1']]},
{id:"avg",lv:3,t:["Smooth noisy data","تنعيم البيانات المشوّشة"],
 task:["Sensors are noisy. Write moving_average(values, n) that returns the average of every n values in a row. Example: [10,20,30,40] with n=2 gives [15.0, 25.0, 35.0].","الحسّاسات مشوّشة. اكتب moving_average(values, n) لتُرجع متوسط كل n قيم متتالية. مثال: [10,20,30,40] مع n=2 تعطي [15.0, 25.0, 35.0]."],
 start:'def moving_average(values, n):\n    return []\n',
 hint:['Loop i from 0 to len(values) - n. Average values[i:i+n].','مرّ بـ i من 0 إلى len(values) - n. احسب متوسط values[i:i+n].'],
 sol:'def moving_average(values, n):\n    out = []\n    for i in range(len(values) - n + 1):\n        window = values[i:i + n]\n        out.append(sum(window) / n)\n    return out',
 tests:[["n=3 on six values","n=3 على ست قيم",'moving_average([10,20,30,40,50,60],3)==[20.0,30.0,40.0,50.0]'],["Window as long as the data","نافذة بطول البيانات",'moving_average([1,2,3],3)==[2.0]'],["Window longer than data gives []","النافذة أطول من البيانات تعطي []",'moving_average([1,2],3)==[]']]},
{id:"brain",lv:3,t:["Rover brain","دماغ المركبة"],
 task:["Write terrain(slope_deg, roughness) for a rover. AVOID if slope is above 25 or roughness above 0.7. Otherwise CAREFUL if slope is above 10 or roughness above 0.4. Otherwise GO. This is a tiny rule-based AI.","اكتب terrain(slope_deg, roughness) لمركبة. تُرجع AVOID إذا كان الميل أكبر من 25 أو الخشونة أكبر من 0.7. وإلا CAREFUL إذا كان الميل أكبر من 10 أو الخشونة أكبر من 0.4. وإلا GO. هذا ذكاء اصطناعي صغير قائم على القواعد."],
 start:'def terrain(slope_deg, roughness):\n    return "GO"\n',
 hint:['Check the strictest rule first (AVOID), then CAREFUL, then GO. Use "or".','افحص الشرط الأشد أولاً (AVOID) ثم CAREFUL ثم GO. استخدم "or".'],
 sol:'def terrain(slope_deg, roughness):\n    if slope_deg > 25 or roughness > 0.7:\n        return "AVOID"\n    if slope_deg > 10 or roughness > 0.4:\n        return "CAREFUL"\n    return "GO"',
 tests:[["Flat and smooth is GO","مستوية وناعمة = GO",'terrain(5,0.1)=="GO"'],["Medium slope is CAREFUL","ميل متوسط = CAREFUL",'terrain(15,0.1)=="CAREFUL"'],["Rough ground is CAREFUL","أرض خشنة = CAREFUL",'terrain(5,0.5)=="CAREFUL"'],["Steep or very rough is AVOID","شديدة الميل أو الخشونة = AVOID",'terrain(30,0.1)=="AVOID" and terrain(5,0.9)=="AVOID"']]}
];
var FREE={id:"free",start:'# Free play: write any Python, then press Run (or Ctrl+Enter)\nimport math\n\nr = 6778  # km from Earth\'s centre (the ISS)\nv = math.sqrt(398600 / r)\nprint("ISS speed:", round(v, 2), "km/s")\n'};
var LV=[["Level 1: first steps","المستوى 1: الخطوات الأولى"],["Level 2: functions and orbits","المستوى 2: الدوال والمدارات"],["Level 3: navigation and AI","المستوى 3: الملاحة والذكاء"]];

/* friendly explanations for the most common errors */
function explain(err){
 var ty=err.type,m=err.msg||"";
 if(ty==="SyntaxError"||ty==="IndentationError"||ty==="TabError")return T("Python cannot read this line. Check the colons (:), brackets, quotes and the spaces at the start of the line.","لا تستطيع بايثون قراءة هذا السطر. افحص النقطتين (:) والأقواس وعلامات الاقتباس والمسافات في بداية السطر.");
 if(ty==="NameError")return T("Python does not know this name. Check the spelling and the capital letters, and that you created it before using it.","لا تعرف بايثون هذا الاسم. افحص الإملاء والحروف الكبيرة، وتأكد أنك أنشأته قبل استخدامه.");
 if(ty==="TypeError")return T("These values do not fit together (for example text + number). Check what you are adding or calling.","هذه القيم لا تتوافق معاً (مثل نص + رقم). افحص ما تجمعه أو تستدعيه.");
 if(ty==="ZeroDivisionError")return T("You divided by zero. Check the number you divide by.","قسمت على صفر. افحص الرقم الذي تقسم عليه.");
 if(ty==="IndexError")return T("You asked for an item that is not in the list. Lists start at 0.","طلبت عنصراً غير موجود في القائمة. القوائم تبدأ من 0.");
 if(ty==="RuntimeError"&&/input\(\)/.test(m))return T("input() does not work here. Put the value in a variable instead.","input() لا تعمل هنا. ضع القيمة في متغيّر بدلاً منها.");
 return T("Read the message above. It names the line where Python stopped.","اقرأ الرسالة أعلاه. هي تحدد السطر الذي توقفت عنده بايثون.");
}

/* ---------- state ---------- */
var S={open:false,cur:"free",busy:false,ready:false,loading:false,opener:null,res:null,err:null,out:"",solved:false,fail:""};
var W=null,RID=0,runTimer=null,loadTimer=null,root=null;

function chOf(id){for(var i=0;i<CH.length;i++)if(CH[i].id===id)return CH[i];return null}
function codeFor(id){var s=load();return s.code&&s.code[id]!=null?s.code[id]:(id==="free"?FREE.start:chOf(id).start)}
function saveCode(id,code){var s=load();s.code=s.code||{};s.code[id]=code;save(s)}
function isDone(id){var s=load();return !!(s.done&&s.done[id])}
function markDone(id){var s=load();s.done=s.done||{};s.done[id]=1;save(s)}
function doneCount(){var s=load();return s.done?Object.keys(s.done).length:0}

/* ---------- engine ---------- */
function killWorker(){if(W){try{W.terminate()}catch(e){}}W=null;S.ready=false;S.loading=false;pyBaseIdx=0;pyDone=false;clearTimeout(loadTimer)}
function pyInit(){if(W&&!pyDone)W.postMessage({t:"pyinit",base:new URL(PY_BASES[pyBaseIdx%PY_BASES.length],document.baseURI).href})}
function ensureWorker(){
 if(W)return W;
 try{W=new Worker("pyworker.js?v=2")}catch(e){W=null;engineFail(T("This browser cannot start the Python engine.","هذا المتصفح لا يستطيع تشغيل محرك بايثون."));return null}
 W.onmessage=onMsg;
 W.onerror=function(){if(!S.ready)engineFail(T("Could not load the Python engine. Check your internet connection and try again.","تعذّر تحميل محرك بايثون. تأكد من اتصالك بالإنترنت وحاول مرة أخرى."))};
 S.loading=true;S.fail="";
 clearTimeout(loadTimer);loadTimer=setTimeout(function(){if(!S.ready)engineFail(T("Loading the Python engine took too long. Check your internet connection and try again.","استغرق تحميل محرك بايثون وقتاً طويلاً. تأكد من اتصالك بالإنترنت وحاول مرة أخرى."))},LOAD_LIMIT_MS);
 W.postMessage({t:"init"});
 return W;
}
function engineFail(msg){
 /* Only reached when even the same-origin engine failed; the CDN engine is a background bonus. */
 killWorker();pending=null;
 S.fail=msg+" "+T("Press Run to try again.","اضغط «شغّل» للمحاولة مرة أخرى.");
 S.busy=false;clearTimeout(runTimer);setStatus();setBusy()}
var pending=null;
function onMsg(ev){
 var m=ev.data||{};
 if(m.t==="ready"){S.ready=true;S.loading=false;clearTimeout(loadTimer);setStatus();if(pending)send();pyInit()}
 else if(m.t==="pyready"){pyDone=true;if(!S.ready){S.ready=true;S.loading=false;clearTimeout(loadTimer);if(pending)send()}setStatus()}
 else if(m.t==="pyfail"){
   /* Background upgrade failed on this mirror: quietly try the next one.
      If Skulpt also failed and no mirrors remain, surface the failure. */
   if(pyBaseIdx<PY_BASES.length-1){pyBaseIdx++;pyInit()}
   else{pyDone=true;if(!S.ready)engineFail(T("Could not load the Python engine. Check your internet connection and try again.","تعذّر تحميل محرك بايثون. تأكد من اتصالك بالإنترنت وحاول مرة أخرى.")+(m.error?" ("+String(m.error).slice(0,120)+")":""))}
 }
 else if(m.t==="skfail"){
   /* Same-origin engine failed (very unlikely): fall back to waiting for the CDN engine. */
   clearTimeout(loadTimer);loadTimer=setTimeout(function(){if(!S.ready)engineFail(T("Loading the Python engine took too long. Check your internet connection and try again.","استغرق تحميل محرك بايثون وقتاً طويلاً. تأكد من اتصالك بالإنترنت وحاول مرة أخرى."))},90000);
   pyInit();
 }
 else if(m.t==="fail"){if(!S.ready)engineFail(T("Could not load the Python engine. Check your internet connection and try again.","تعذّر تحميل محرك بايثون. تأكد من اتصالك بالإنترنت وحاول مرة أخرى."))}
 else if(m.t==="started"){clearTimeout(runTimer);runTimer=setTimeout(function(){tooLong(m.id)},RUN_LIMIT_MS)}
 else if(m.t==="result"){if(!pending||m.id!==pending.id)return;clearTimeout(runTimer);var p=pending;pending=null;finish(p,m.data)}
}
function tooLong(id){
 if(!pending||pending.id!==id)return;
 pending=null;killWorker();S.busy=false;S.err={type:"Timeout",msg:"",line:null};S.out="";S.res=null;
 showResult();setStatus();setBusy();
}

/* ---------- running ---------- */
function run(){
 if(S.busy||!root)return;
 var ta=root.querySelector(".pl-code");if(!ta)return;
 var code=ta.value,ch=chOf(S.cur);
 saveCode(S.cur,code);
 S.busy=true;S.err=null;S.out="";S.res=null;S.solved=false;
 pending={id:++RID,code:code,tests:JSON.stringify(ch?ch.tests.map(function(t){return{expr:t[2]}}):[]),cur:S.cur};
 setBusy();showResult();
 if(!ensureWorker())return;
 if(S.ready)send();else setStatus();
}
function send(){if(W&&pending)W.postMessage({t:"run",id:pending.id,code:pending.code,tests:pending.tests})}
function stop(){
 if(!S.busy)return;
 pending=null;clearTimeout(runTimer);killWorker();S.busy=false;S.err=null;S.out="";S.res=null;
 showResult();setStatus();setBusy();
}
function finish(p,data){
 var d;try{d=JSON.parse(data)}catch(e){d={out:"",err:{type:"Error",msg:String(data),line:null},res:[]}}
 S.busy=false;S.out=d.out||"";S.err=d.err||null;S.res=d.res&&d.res.length?d.res:null;
 var ch=chOf(p.cur);
 if(ch&&!S.err&&S.res&&S.res.every(Boolean)&&S.res.length===ch.tests.length){S.solved=true;markDone(ch.id);refreshList()}
 showResult();setBusy();setStatus();
}

/* ---------- UI ---------- */
function build(keepCode){
 var ar=isAr(),code=keepCode!=null?keepCode:codeFor(S.cur);
 if(!root){root=document.createElement("div");root.id="pyLab";root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");document.body.appendChild(root)}
 root.dir=ar?"rtl":"ltr";root.setAttribute("aria-label",T("Code Lab","معمل الكود"));
 root.innerHTML=
 '<div class="pl-in">'+
  '<header class="pl-top"><div class="pl-brand"><span class="pl-logo" aria-hidden="true">{ }</span><div><b>'+T("Code Lab","معمل الكود")+'</b><small>'+T("Real Python, running in your browser","بايثون حقيقية تعمل داخل متصفحك")+'</small></div></div>'+
  '<div class="pl-prog" id="plProg"></div><button type="button" class="pl-x" aria-label="'+T("Close","إغلاق")+'">×</button></header>'+
  '<div class="pl-body"><nav class="pl-list" id="plList" aria-label="'+T("Challenges","التحديات")+'"></nav>'+
  '<main class="pl-main"><div class="pl-head" id="plHead"></div>'+
   '<textarea class="pl-code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" dir="ltr" aria-label="'+T("Python code","كود بايثون")+'"></textarea>'+
   '<div class="pl-bar"><button type="button" class="pl-run">▶ '+T("Run","شغّل")+' <i>Ctrl+Enter</i></button><button type="button" class="pl-stop" hidden>■ '+T("Stop","أوقف")+'</button>'+
   '<button type="button" class="pl-reset">↺ '+T("Reset","إعادة")+'</button><span class="pl-sp"></span><button type="button" class="pl-hint" hidden>💡 '+T("Hint","تلميح")+'</button><button type="button" class="pl-sol" hidden>'+T("Show solution","أرني الحل")+'</button></div>'+
   '<div class="pl-tests" id="plTests"></div><div class="pl-msg" id="plMsg" aria-live="polite"></div>'+
   '<pre class="pl-out" id="plOut" aria-live="polite" dir="ltr"></pre><p class="pl-status" id="plStatus"></p></main></div></div>';
 var ta=root.querySelector(".pl-code");ta.value=code;
 refreshList();renderHead();showResult();setBusy();setStatus();
}
function refreshList(){
 var el=root&&root.querySelector("#plList");if(!el)return;
 var h='<button type="button" class="pl-item'+(S.cur==="free"?" on":"")+'" data-id="free"><i>✎</i><span>'+T("Free play","لعب حر")+'</span></button>';
 for(var lv=1;lv<=3;lv++){
  h+='<div class="pl-lv">'+esc(LV[lv-1][isAr()?1:0])+'</div>';
  CH.forEach(function(c){if(c.lv!==lv)return;h+='<button type="button" class="pl-item'+(S.cur===c.id?" on":"")+(isDone(c.id)?" done":"")+'" data-id="'+c.id+'"><i>'+(isDone(c.id)?"✓":"○")+'</i><span>'+esc(c.t[isAr()?1:0])+'</span></button>'});
 }
 el.innerHTML=h;
 var p=root.querySelector("#plProg");if(p)p.innerHTML='<span>'+doneCount()+' / '+CH.length+'</span><div class="pl-bar-bg"><div class="pl-bar-fg" style="width:'+Math.round(doneCount()/CH.length*100)+'%"></div></div>';
}
function renderHead(){
 var c=chOf(S.cur),h=root.querySelector("#plHead");
 if(!c){h.innerHTML='<h2>'+T("Free play","لعب حر")+'</h2><p>'+T("Write anything you like. Try changing r to another orbit, or print your own message.","اكتب ما تشاء. جرّب تغيير r إلى مدار آخر، أو اطبع رسالتك.")+'</p>';
  root.querySelector(".pl-hint").hidden=true;root.querySelector(".pl-sol").hidden=true;root.querySelector("#plTests").innerHTML="";return}
 var ar=isAr()?1:0;
 h.innerHTML='<span class="pl-chip">'+esc(LV[c.lv-1][ar])+'</span><h2>'+esc(c.t[ar])+'</h2><p>'+esc(c.task[ar])+'</p>';
 root.querySelector(".pl-hint").hidden=false;root.querySelector(".pl-sol").hidden=false;
 renderTests();
}
function renderTests(){
 var c=chOf(S.cur),el=root.querySelector("#plTests");if(!c){el.innerHTML="";return}
 var ar=isAr()?1:0;
 el.innerHTML='<b>'+T("Goals","الأهداف")+'</b>'+c.tests.map(function(t,i){var st=S.res&&!S.err?(S.res[i]?"ok":"bad"):"idle";return '<div class="pl-t '+st+'"><i>'+(st==="ok"?"✓":st==="bad"?"✗":"○")+'</i><span>'+esc(t[ar])+'</span></div>'}).join("");
}
function showResult(){
 if(!root)return;
 var out=root.querySelector("#plOut"),msg=root.querySelector("#plMsg");if(!out)return;
 var o=S.out||"";out.textContent=o;out.hidden=!o&&!S.err;
 var m="";
 if(S.err&&S.err.type==="Timeout"){m='<div class="pl-m warn"><b>'+T("Your code ran too long, so it was stopped.","استغرق الكود وقتاً طويلاً فتم إيقافه.")+'</b> '+T("Check for a loop that never ends (while True, or a counter that never changes).","افحص وجود حلقة لا تنتهي (while True أو عدّاد لا يتغير).")+'</div>'}
 else if(S.err){var ln=S.err.line?T(" (line "+S.err.line+")"," (السطر "+S.err.line+")"):"";m='<div class="pl-m err"><b>'+esc(S.err.type)+esc(ln)+':</b> <code dir="ltr">'+esc(S.err.msg||"")+'</code><p>'+esc(explain(S.err))+'</p></div>'}
 else if(S.solved){var nx=nextId();m='<div class="pl-m win"><b>★ '+T("Mission complete!","أحسنت! أتممت المهمة!")+'</b> '+T("All goals passed.","كل الأهداف تحققت.")+(nx?' <button type="button" class="pl-next" data-id="'+nx+'">'+T("Next challenge","التحدي التالي")+' →</button>':' '+T("You finished every challenge. Try Free play!","أنهيت كل التحديات. جرّب اللعب الحر!"))+'</div>'}
 else if(S.res&&S.res.length&&!S.busy){m='<div class="pl-m info">'+T("Not there yet. Compare each goal above with your output, then try again.","لم تصل بعد. قارن كل هدف أعلاه بالناتج ثم حاول مرة أخرى.")+'</div>'}
 msg.innerHTML=m;
 renderTests();
}
function nextId(){var i=CH.findIndex(function(c){return c.id===S.cur});for(var k=i+1;k<CH.length;k++)if(!isDone(CH[k].id))return CH[k].id;for(var j=0;j<i;j++)if(!isDone(CH[j].id))return CH[j].id;return null}
function setBusy(){
 if(!root)return;
 var r=root.querySelector(".pl-run"),s=root.querySelector(".pl-stop");if(!r)return;
 r.disabled=S.busy;s.hidden=!S.busy;
}
function setStatus(){
 var el=root&&root.querySelector("#plStatus");if(!el)return;
 var t;
 if(S.fail)t='<span class="bad">'+esc(S.fail)+'</span>';
 else if(S.busy&&!S.ready)t=T("Starting Python...","جارٍ تشغيل بايثون...");
 else if(S.busy)t=T("Running...","جارٍ التشغيل...");
 else if(S.ready)t='<span class="ok">●</span> '+T("Python is ready.","بايثون جاهزة.");
 else t=T("Python runs in your browser. Your code stays on your device.","بايثون تعمل داخل متصفحك. كودك يبقى على جهازك.");
 el.innerHTML=t;
}

/* ---------- events ---------- */
function select(id){
 if(S.busy)stop();
 var ta=root.querySelector(".pl-code");if(ta)saveCode(S.cur,ta.value);
 S.cur=id;S.res=null;S.err=null;S.out="";S.solved=false;
 root.querySelector(".pl-code").value=codeFor(id);
 refreshList();renderHead();showResult();
 var li=root.querySelector(".pl-item.on");if(li&&li.scrollIntoView)try{li.scrollIntoView({block:"nearest",inline:"nearest"})}catch(e){}
}
function onClick(e){
 if(!S.open)return;
 var t=e.target;
 if(t.closest(".pl-x")){close();return}
 var it=t.closest(".pl-item,.pl-next");if(it&&root.contains(it)){select(it.dataset.id);return}
 if(t.closest(".pl-run")){run();return}
 if(t.closest(".pl-stop")){stop();return}
 if(t.closest(".pl-reset")){var c=chOf(S.cur);root.querySelector(".pl-code").value=S.cur==="free"?FREE.start:c.start;saveCode(S.cur,root.querySelector(".pl-code").value);S.res=null;S.err=null;S.out="";S.solved=false;showResult();return}
 if(t.closest(".pl-hint")){var h=chOf(S.cur);if(h){var m=root.querySelector("#plMsg");m.innerHTML='<div class="pl-m hint">💡 '+esc(h.hint[isAr()?1:0])+'</div>'}return}
 if(t.closest(".pl-sol")){var s=chOf(S.cur);if(s&&confirm(T("Show the solution? Try the hint first, it is more fun to solve it yourself.","أرني الحل؟ جرّب التلميح أولاً، حلّها بنفسك أمتع.")))root.querySelector(".pl-code").value=s.sol;return}
}
function onKey(e){
 if(!S.open)return;
 if(e.key==="Escape"){close();return}
 var ta=e.target;
 if(!ta||!ta.classList||!ta.classList.contains("pl-code"))return;
 if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();run();return}
 if(e.key==="Tab"){
  e.preventDefault();var a=ta.selectionStart,b=ta.selectionEnd;
  ta.value=ta.value.slice(0,a)+"    "+ta.value.slice(b);ta.selectionStart=ta.selectionEnd=a+4;return}
 if(e.key==="Enter"&&!e.shiftKey&&!e.ctrlKey&&!e.metaKey){
  var v=ta.value,p=ta.selectionStart,ls=v.lastIndexOf("\n",p-1)+1,line=v.slice(ls,p),ind=/^\s*/.exec(line)[0];
  if(/:\s*$/.test(line))ind+="    ";
  e.preventDefault();var ins="\n"+ind;ta.value=v.slice(0,p)+ins+v.slice(ta.selectionEnd);ta.selectionStart=ta.selectionEnd=p+ins.length}
}
function onInput(e){if(S.open&&e.target&&e.target.classList&&e.target.classList.contains("pl-code"))saveCode(S.cur,e.target.value)}

function open(id){
 S.opener=document.activeElement;if(!S.open)S.prevHash=location.hash&&location.hash!=="#codelab"?location.hash:"#home";
 if(!root||!S.open){S.open=true;build()}
 if(id&&(id==="free"||chOf(id)))select(id);
 else if(S.cur==="free"&&!load().seen){var s=load();s.seen=1;save(s);var first=CH.filter(function(c){return !isDone(c.id)})[0];if(first&&doneCount()===0)select(first.id)}
 root.classList.add("on");document.documentElement.classList.add("pl-open");ensureWorker();setStatus();
 var ta=root.querySelector(".pl-code");if(ta)setTimeout(function(){try{ta.focus({preventScroll:true})}catch(e){}},50);
 try{if(location.hash!=="#codelab")window.history.replaceState(null,"","#codelab")}catch(e){}
}
function close(){
 if(!root)return;
 stop();var ta=root.querySelector(".pl-code");if(ta)saveCode(S.cur,ta.value);
 root.classList.remove("on");document.documentElement.classList.remove("pl-open");S.open=false;
 try{if(location.hash==="#codelab")window.history.replaceState(null,"",S.prevHash||"#home")}catch(e){}
 try{if(S.opener&&S.opener.focus)S.opener.focus()}catch(e){}
}
function rerender(){if(!S.open||!root)return;var ta=root.querySelector(".pl-code");build(ta?ta.value:null)}

document.addEventListener("click",onClick);
document.addEventListener("keydown",onKey);
document.addEventListener("input",onInput);
try{(window.EXT_RENDER=window.EXT_RENDER||[]).push(rerender)}catch(e){}
window.addEventListener("hashchange",function(){if(location.hash==="#codelab"&&!S.open)open()});
window.njPyLab={open:open,close:close,challenges:CH.length};
if(location.hash==="#codelab")setTimeout(function(){open()},400);
})();
