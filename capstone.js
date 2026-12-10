/* Mission Capstone: the learner designs a real 3U CubeSat mission (orbit + parts), watches the physics react live, fixes failing checks, then "launches" and gets a Mission Report.
   Everything is computed on the device from textbook formulas (circular orbit, eclipse geometry, link budget by data volume). Numbers are classroom estimates, not flight-certified.
   Entry points: window.njCapstone.open(), the "Mission Capstone" hero button, the banner in the Labs screen, and the #capstone link. Progress: localStorage "nj-capstone". */
(function(){
"use strict";
if(typeof document==="undefined")return;
var KEY="nj-capstone";
function isAr(){try{return LANG==="ar"}catch(e){return false}}
function T(en,ar){return isAr()?ar:en}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}

/* ---------------- physics model (pure, testable) ---------------- */
var MU=398600.4418, RE=6371, MASS_LIMIT=4.0, BASE_M=1.1, BASE_P=0.8, DOD=0.3, SOLAR_EFF=0.85, MASK=10*Math.PI/180, LAT_BOOST=1.8;
var PARTS={
 payload:{
  cam_std:{m:.8,p:3.5,ifov:10e-6,mb:150,n:["Camera 10 µrad","كاميرا 10 µrad"],d:["Takes pictures. 5 m detail from 500 km. About 150 MB of images a day.","تلتقط صوراً. تفصيل 5 م من ارتفاع 500 كم. حوالي 150 ميغابايت صور يومياً."]},
  cam_hd:{m:1.3,p:5.5,ifov:6e-6,mb:320,n:["Camera HD 6 µrad","كاميرا عالية 6 µrad"],d:["Sharper (3 m from 500 km) but heavier and hungrier. About 320 MB a day.","أدق (3 م من 500 كم) لكنها أثقل وتستهلك أكثر. حوالي 320 ميغابايت يومياً."]},
  mag:{m:.4,p:1.5,mb:5,n:["Magnetometer","مقياس المغناطيسية"],d:["Measures Earth's magnetic field to see space-weather storms. Tiny data: about 5 MB a day.","يقيس مجال الأرض المغناطيسي لرصد عواصف الطقس الفضائي. بيانات صغيرة: حوالي 5 ميغابايت يومياً."]},
  relay:{m:.7,p:4.5,mb:40,n:["Message relay","مرحّل رسائل"],d:["Passes messages from remote sensors to a ground station. About 40 MB a day.","ينقل رسائل من حساسات بعيدة إلى محطة أرضية. حوالي 40 ميغابايت يومياً."]}},
 adcs:{
  mtq:{m:.2,p:.5,pt:5,n:["Magnetorquers","ملفات مغناطيسية"],d:["Cheap and light. Points within about 5°.","رخيصة وخفيفة. دقة توجيه حوالي 5°."]},
  wheels:{m:.5,p:1.5,pt:.1,n:["Reaction wheels","عجلات تفاعل"],d:["Precise pointing, about 0.1°. Heavier, uses more power.","توجيه دقيق حوالي 0.1°. أثقل وتستهلك طاقة أكثر."]}},
 radio:{
  uhf:{m:.1,p:1,kbps:9.6,n:["UHF 9.6 kbps","UHF بسرعة 9.6 كيلوبت"],d:["Tiny and simple. Good for commands, slow for data.","صغيرة وبسيطة. جيدة للأوامر وبطيئة للبيانات."]},
  slo:{m:.25,p:2,kbps:256,n:["S-band 256 kbps","S-band بسرعة 256 كيلوبت"],d:["A good middle choice.","خيار وسط جيد."]},
  shi:{m:.4,p:3.5,kbps:2000,n:["S-band 2 Mbps","S-band بسرعة 2 ميغابت"],d:["Fast downlink. Costs mass and power.","هبوط بيانات سريع. يكلف كتلة وطاقة."]}},
 solar:{
  body:{m:.25,w:6,n:["Body-mounted cells","خلايا على الهيكل"],d:["About 6 W in sunlight.","حوالي 6 واط في الشمس."]},
  w2:{m:.55,w:14,n:["2 deployable wings","جناحان قابلان للفتح"],d:["About 14 W in sunlight.","حوالي 14 واط في الشمس."]},
  w4:{m:.9,w:24,n:["4 deployable wings","4 أجنحة قابلة للفتح"],d:["About 24 W in sunlight. Heaviest.","حوالي 24 واط في الشمس. الأثقل."]}},
 battery:{
  b10:{m:.15,wh:10,n:["Battery 10 Wh","بطارية 10 Wh"],d:["Light, small reserve.","خفيفة واحتياطيها صغير."]},
  b20:{m:.25,wh:20,n:["Battery 20 Wh","بطارية 20 Wh"],d:["Balanced.","متوازنة."]},
  b40:{m:.45,wh:40,n:["Battery 40 Wh","بطارية 40 Wh"],d:["Big reserve, heavier.","احتياطي كبير وأثقل."]}}
};
var MISSIONS={
 storm:{lv:1,ic:"⚡",n:["Storm Whisperer","همّاس العواصف"],story:["Solar storms can fry satellites and power grids. Fly a small magnetometer high enough to feel the storms early, and live long enough to warn us.","العواصف الشمسية قد تُتلف الأقمار وشبكات الكهرباء. حلّق بمقياس مغناطيسي صغير عالياً بما يكفي ليشعر بالعواصف مبكراً، وعش طويلاً لتحذّرنا."],
  payload:"mag",life:3,minAlt:600,
  goals:[["Carry the magnetometer","احمل مقياس المغناطيسية"],["Orbit at 600 km or higher","مدار 600 كم أو أعلى"],["Survive 3 years","عِش 3 سنوات"]]},
 link:{lv:2,ic:"📡",n:["Village Link","رابط القرية"],story:["A village has no internet. Your satellite will collect messages from sensors on the ground and pass them to a station. It must be overhead long enough each day.","قرية بلا إنترنت. سيجمع قمرك رسائل من حساسات على الأرض ويمررها إلى محطة. يجب أن يبقى فوقها وقتاً كافياً كل يوم."],
  payload:"relay",life:2,minContact:30,
  goals:[["Carry the message relay","احمل مرحّل الرسائل"],["At least 30 minutes in view of the ground station per day","30 دقيقة على الأقل في مجال محطة الأرض يومياً"],["Survive 2 years","عِش سنتين"]]},
 eyes:{lv:3,ic:"🛰️",n:["Earth Eyes","عيون الأرض"],story:["Farmers need to see which fields are thirsty. Build an imaging satellite that sees 6 m details and sends the pictures home.","المزارعون يحتاجون معرفة الحقول العطشى. ابنِ قمر تصوير يرى تفاصيل 6 م ويرسل الصور إلى الأرض."],
  payload:["cam_std","cam_hd"],life:2,maxGsd:6,maxPoint:1,
  goals:[["Carry a camera","احمل كاميرا"],["See details of 6 m or finer","تفاصيل 6 م أو أدق"],["Point within 1°","توجيه ضمن 1°"],["Survive 2 years","عِش سنتين"]]},
 mars:{lv:4,ic:"🔴",planet:"mars",n:["Mars Weather Watcher","مراقب طقس المريخ"],story:["Dust storms can swallow Mars for months and bury solar-powered robots. Put a small orbiter around Mars to watch the weather. Sunlight is weak there, there is no magnetic field, and Earth is very far.","عواصف الغبار قد تغطي المريخ شهوراً وتدفن الروبوتات التي تعمل بالطاقة الشمسية. ضع مدارياً صغيراً حول المريخ ليراقب الطقس. ضوء الشمس ضعيف هناك ولا يوجد مجال مغناطيسي والأرض بعيدة جداً."],
  payload:["sounder","dustcam"],life:5,maxAlt:500,
  goals:[["Carry the sounder or the dust camera","احمل المسبار أو كاميرا الغبار"],["Orbit at 500 km or lower to resolve dust layers","مدار 500 كم أو أقل لتمييز طبقات الغبار"],["Survive 5 years in orbit","عِش 5 سنوات في المدار"],["Send a day of data to Earth","أرسل بيانات يوم كامل إلى الأرض"]]}
};
/* Mars (6U class, 12 kg): thinner sunlight (43%), no global magnetic field (magnetorquers do not work), Earth link through deep-space antenna passes. */
var MARS_PARTS={
 payload:{
  sounder:{m:1.2,p:6,mb:8,n:["Atmosphere sounder","مسبار الغلاف الجوي"],d:["Measures temperature and dust layers from orbit. About 8 MB a day.","يقيس الحرارة وطبقات الغبار من المدار. حوالي 8 ميغابايت يومياً."]},
  dustcam:{m:2,p:9,mb:90,n:["Dust-storm camera","كاميرا عواصف الغبار"],d:["Wide pictures of storms as they grow. About 90 MB a day.","صور واسعة للعواصف وهي تكبر. حوالي 90 ميغابايت يومياً."]}},
 adcs:{
  mtq:{m:.3,p:.8,pt:5,field:1,n:["Magnetorquers","ملفات مغناطيسية"],d:["Light and cheap. They push against a planet's magnetic field.","خفيفة ورخيصة. تدفع ضد المجال المغناطيسي للكوكب."]},
  wheels:{m:1,p:3,pt:.1,n:["Reaction wheels","عجلات تفاعل"],d:["Precise pointing without any outside help.","توجيه دقيق دون أي مساعدة خارجية."]},
  gas:{m:1.6,p:1.5,pt:1,n:["Cold-gas thrusters","دافعات غاز بارد"],d:["Pointing by puffs of gas. Heavy but simple.","توجيه بنفثات غاز. ثقيلة لكنها بسيطة."]}},
 radio:{
  lo:{m:.4,p:4,kbps:4,n:["X-band 4 kbps","X-band بسرعة 4 كيلوبت"],d:["Small, slow link to Earth.","وصلة صغيرة وبطيئة إلى الأرض."]},
  mid:{m:.8,p:8,kbps:32,n:["X-band 32 kbps","X-band بسرعة 32 كيلوبت"],d:["Medium link to Earth.","وصلة متوسطة إلى الأرض."]},
  hga:{m:1.8,p:14,kbps:128,n:["High-gain dish 128 kbps","طبق عالي الكسب 128 كيلوبت"],d:["Fastest, but heavy and hungry.","الأسرع لكنه ثقيل ويستهلك طاقة."]}},
 solar:{
  w2:{m:1,w:60,n:["2 wings (60 W at Earth)","جناحان (60 واط عند الأرض)"],d:["Mars gets only 43% of Earth's sunlight.","المريخ يصله 43% فقط من ضوء الشمس الذي يصل الأرض."]},
  w4:{m:1.9,w:120,n:["4 wings (120 W at Earth)","4 أجنحة (120 واط عند الأرض)"],d:["A solid choice.","خيار متين."]},
  w6:{m:2.8,w:180,n:["6 wings (180 W at Earth)","6 أجنحة (180 واط عند الأرض)"],d:["Lots of power. Heavy.","طاقة كثيرة. ثقيل."]}},
 battery:{
  b40:{m:.5,wh:40,n:["Battery 40 Wh","بطارية 40 Wh"],d:["Light.","خفيفة."]},
  b80:{m:1,wh:80,n:["Battery 80 Wh","بطارية 80 Wh"],d:["Balanced.","متوازنة."]},
  b160:{m:2,wh:160,n:["Battery 160 Wh","بطارية 160 Wh"],d:["Big reserve. Heavy.","احتياطي كبير. ثقيلة."]}}
};
var PLANETS={earth:{mu:MU,re:RE,sun:1,limit:MASS_LIMIT,baseM:BASE_M,baseP:BASE_P,altMin:400,altMax:1000,alt0:500},
 mars:{mu:42828.37,re:3389.5,sun:0.43,limit:12,baseM:3,baseP:2,altMin:250,altMax:800,alt0:400}};
function partsFor(m){return MISSIONS[m]&&MISSIONS[m].planet==="mars"?MARS_PARTS:PARTS}
function planetFor(m){return PLANETS[(MISSIONS[m]&&MISSIONS[m].planet)||"earth"]}
var DEF={payload:"mag",adcs:"mtq",radio:"slo",solar:"w2",battery:"b20"};

function lifetimeYears(h,pn){return Math.min(50,pn==="mars"?0.5*Math.exp((h-150)/50):0.4*Math.exp((h-400)/60))}
function orbit(h,pn){
 var P=PLANETS[pn||"earth"],mu=P.mu,re=P.re;
 var r=re+h,v=Math.sqrt(mu/r),T=2*Math.PI*Math.sqrt(r*r*r/mu)/60,n=1440/T;
 var ecl=Math.asin(re/r)/Math.PI,passes,contact;
 if(pn==="mars"){passes=1;contact=1440*(1-ecl)*0.25}   /* Mars hides Earth for the shadow share of each orbit; deep-space antennas serve us about 25% of the day */
 else{var lam=Math.acos(re*Math.cos(MASK)/r)-MASK;passes=2*n*lam/Math.PI*LAT_BOOST;contact=passes*(T*lam/Math.PI*0.785)}
 return{h:h,v:v,T:T,n:n,ecl:ecl,eclMin:T*ecl,passes:passes,contact:contact,life:lifetimeYears(h,pn)};
}
function evaluate(d){
 var M=MISSIONS[d.mission],PL=planetFor(d.mission),o=orbit(d.alt,M.planet),P=partsFor(d.mission),pl=P.payload[d.payload],ad=P.adcs[d.adcs],ra=P.radio[d.radio],so=P.solar[d.solar],ba=P.battery[d.battery];
 var mass=PL.baseM+pl.m+ad.m+ra.m+so.m+ba.m;
 var cons=PL.baseP+pl.p+ad.p+ra.p;
 var gen=so.w*PL.sun*(1-o.ecl)*SOLAR_EFF;
 var needWh=cons*o.eclMin/60/DOD, haveWh=ba.wh;
 var capMB=ra.kbps*1000/8*o.contact*60/1e6;
 var gsd=pl.ifov?d.alt*1000*pl.ifov:null;
 var okPayload=Array.isArray(M.payload)?M.payload.indexOf(d.payload)>=0:M.payload===d.payload;
 var C=[];
 function add(id,ok,val,lim,en,ar){C.push({id:id,ok:!!ok,val:val,lim:lim,t:[en,ar]})}
 add("payload",okPayload,null,null,"The payload fits the mission","الحمولة تناسب المهمة");
 add("mass",mass<=PL.limit+1e-9,mass,PL.limit,"Mass is within "+PL.limit.toFixed(1)+" kg ("+(M.planet==="mars"?"6U":"3U")+" limit)","الكتلة ضمن "+PL.limit.toFixed(1)+" كغ (حد "+(M.planet==="mars"?"6U":"3U")+")");
 add("power",gen>=cons*1.1,gen,cons*1.1,"Solar power covers the load with 10% margin","الطاقة الشمسية تغطي الحمل بهامش 10%");
 add("battery",haveWh>=needWh,haveWh,needWh,"Battery carries you through the eclipse","البطارية تعبر بك فترة الظل");
 add("life",o.life>=M.life,o.life,M.life,"Orbit lasts at least "+M.life+" years before it decays","المدار يدوم "+M.life+" سنوات على الأقل قبل أن يتحلل");
 add("data",capMB>=pl.mb,capMB,pl.mb,"Radio can send a day of data in the time you can see the station","الراديو يرسل بيانات يوم كامل في الوقت الذي ترى فيه المحطة");
 if(!M.planet)add("rad",d.alt<=900,d.alt,900,"Radiation is manageable (900 km or lower)","الإشعاع محتمل (900 كم أو أقل)");
 if(M.planet==="mars")add("field",!ad.field,null,null,"Pointing works without a magnetic field","التوجيه يعمل دون مجال مغناطيسي");
 if(M.minAlt)add("alt",d.alt>=M.minAlt,d.alt,M.minAlt,"Altitude is "+M.minAlt+" km or more to sense the storms early","الارتفاع "+M.minAlt+" كم أو أكثر لاستشعار العواصف مبكراً");
 if(M.maxAlt)add("maxalt",d.alt<=M.maxAlt,d.alt,M.maxAlt,"Altitude is "+M.maxAlt+" km or lower to resolve the dust layers","الارتفاع "+M.maxAlt+" كم أو أقل لتمييز طبقات الغبار");
 if(M.minContact)add("contact",o.contact>=M.minContact,o.contact,M.minContact,"At least "+M.minContact+" min per day in view of the ground station","على الأقل "+M.minContact+" دقيقة يومياً في مجال محطة الأرض");
 if(M.maxGsd){add("gsd",gsd!==null&&Math.round(gsd*100)/100<=M.maxGsd,gsd,M.maxGsd,"Picture detail is "+M.maxGsd+" m or finer","تفصيل الصورة "+M.maxGsd+" م أو أدق");
  add("point",ad.pt<=M.maxPoint,ad.pt,M.maxPoint,"Pointing is within "+M.maxPoint+"°","التوجيه ضمن "+M.maxPoint+"°")}
 return{o:o,mass:mass,cons:cons,gen:gen,needWh:needWh,haveWh:haveWh,capMB:capMB,gsd:gsd,checks:C,pass:C.filter(function(c){return c.ok}).length,total:C.length,ready:C.every(function(c){return c.ok})};
}
/* what to do when a check fails (teaching hints) */
var WHY={
 payload:["Each mission needs its own instrument. Read the mission story and pick the payload that does that job.","لكل مهمة جهازها. اقرأ قصة المهمة واختر الحمولة التي تؤدي هذه المهمة."],
 mass:["A 3U CubeSat may weigh at most 4 kg. Every part has mass: swap to lighter ones (smaller battery, fewer wings, magnetorquers).","أقصى وزن لقمر 3U هو 4 كغ. لكل قطعة كتلة: بدّل بقطع أخف (بطارية أصغر، أجنحة أقل، ملفات مغناطيسية).",],
 power:["Power in = panel watts × share of the orbit in sunlight. If it is lower than what the parts use, add panel area, or pick leaner parts.","الطاقة الداخلة = وات الألواح × نسبة المدار في الشمس. إن كانت أقل من استهلاك القطع فزد مساحة الألواح أو اختر قطعاً أقل استهلاكاً."],
 battery:["In Earth's shadow there is no sun. The battery must supply the load for the whole eclipse, and we only use 30% of it to keep it healthy.","في ظل الأرض لا شمس. يجب أن تغذّي البطارية الحمل طوال الكسوف، ونستخدم 30% منها فقط لتبقى سليمة."],
 life:["Thin air at low altitude drags the satellite down. Fly higher to live longer: lifetime grows very fast with altitude.","هواء رقيق في الارتفاع المنخفض يسحب القمر للأسفل. حلّق أعلى لتعيش أطول: العمر يزيد بسرعة كبيرة مع الارتفاع."],
 data:["Data sent = radio speed × minutes in view. Pick a faster radio, or fly higher so the station sees you for longer each day.","البيانات المرسلة = سرعة الراديو × دقائق المشاهدة. اختر راديو أسرع أو حلّق أعلى ليراك المحطة وقتاً أطول يومياً."],
 rad:["Above about 900 km you meet the Van Allen belts. Cheap electronics get damaged there.","فوق 900 كم تقترب من أحزمة فان ألن، وتتضرر الإلكترونيات الرخيصة هناك."],
 field:["Magnetorquers push against a planet's magnetic field. Mars has no global field, so they do nothing there. Use wheels or thrusters.","الملفات المغناطيسية تدفع ضد مجال الكوكب المغناطيسي. والمريخ بلا مجال عام فلا تعمل هناك. استخدم العجلات أو الدافعات."],
 maxalt:["The sounder must be close to see thin dust layers. Lower the orbit, but remember that very low orbits decay sooner.","المسبار يجب أن يكون قريباً ليرى طبقات الغبار الرقيقة. اخفض المدار لكن تذكر أن المدارات المنخفضة جداً تتحلل أسرع."],
 alt:["This mission needs a higher orbit. Move the altitude slider up.","تحتاج هذه المهمة مداراً أعلى. حرّك منزلق الارتفاع للأعلى."],
 contact:["The higher you fly, the more of the ground you see, so the longer you stay in view. Raise the orbit.","كلما ارتفعت رأيت جزءاً أكبر من الأرض فتبقى في المجال وقتاً أطول. ارفع المدار."],
 gsd:["Detail = altitude × the camera's sharpness. Fly lower, or choose the sharper HD camera. But lower orbits live shorter lives: that is the trade-off.","التفصيل = الارتفاع × حدّة الكاميرا. حلّق أخفض أو اختر الكاميرا الأدق. لكن المدارات المنخفضة أقصر عمراً: هذه هي المقايضة."],
 point:["A camera must stay aimed at the ground. Magnetorquers are not precise enough; reaction wheels are.","الكاميرا يجب أن تبقى موجهة نحو الأرض. الملفات المغناطيسية ليست دقيقة كفاية أما عجلات التفاعل فدقيقة."]
};

/* ---------------- UI ---------------- */
var S={open:false,mission:null,d:null,opener:null,prevHash:"#home",fixed:{},seenFail:{},launched:false};
var root=null,raf=0,ang=0,lastT=0;

function designFor(m){var st=load(),dd=st.designs&&st.designs[m];var PS=partsFor(m),base={mission:m,alt:planetFor(m).alt0,payload:DEF.payload,adcs:DEF.adcs,radio:DEF.radio,solar:DEF.solar,battery:DEF.battery};
 var M=MISSIONS[m];base.payload=Array.isArray(M.payload)?M.payload[0]:M.payload;var f0=function(k,i){return PS[k][DEF[k]]?DEF[k]:Object.keys(PS[k])[i]};base.adcs=f0("adcs",0);base.radio=f0("radio",1);base.solar=f0("solar",0);base.battery=f0("battery",1);
 if(dd)for(var k in dd)if(k in base&&((k==="alt"&&dd[k]>=planetFor(m).altMin&&dd[k]<=planetFor(m).altMax)||(PS[k]&&PS[k][dd[k]])))base[k]=dd[k];return base}
function saveDesign(){var st=load();st.designs=st.designs||{};var d=S.d;st.designs[d.mission]={alt:d.alt,payload:d.payload,adcs:d.adcs,radio:d.radio,solar:d.solar,battery:d.battery};save(st)}
function doneMap(){return load().done||{}}
function doneCount(){return Object.keys(doneMap()).length}
function fmt(x,n){return (Math.round(x*Math.pow(10,n))/Math.pow(10,n)).toFixed(n)}

function mcards(){
 var dm=doneMap();
 return Object.keys(MISSIONS).map(function(k){var M=MISSIONS[k],ar=isAr()?1:0;
  return '<button type="button" class="cp-mc" data-m="'+k+'"><i aria-hidden="true">'+M.ic+'</i><b>'+esc(M.n[ar])+'</b><span class="cp-lv">'+T("Level ","المستوى ")+M.lv+(dm[k]?' · ★ '+T("Launched","أُطلقت"):"")+'</span><small>'+esc(M.story[ar])+'</small></button>'}).join("");
}
function buildHome(){
 var ar=isAr();
 root.innerHTML='<div class="cp-in"><div class="cp-top"><div class="cp-brand"><span class="cp-logo" aria-hidden="true">🚀</span><div><b>'+T("Mission Capstone","مشروع المهمة")+'</b><small>'+T("Design a real CubeSat mission. Make the physics say yes.","صمّم مهمة قمر حقيقية. اجعل الفيزياء توافق.")+'</small></div></div><button type="button" class="cp-x" aria-label="'+T("Close","إغلاق")+'">×</button></div>'+
 '<div class="cp-body cp-home"><p class="cp-lead">'+T("Choose a mission. You will pick the orbit and every part, and see mass, power, eclipse, data and lifetime react as you change them. When every check turns green you can launch and take your Mission Report.","اختر مهمة. ستختار المدار وكل قطعة وسترى الكتلة والطاقة والكسوف والبيانات والعمر تتفاعل مع تغييراتك. عندما تصبح كل الفحوصات خضراء تستطيع الإطلاق وتحصل على تقرير مهمتك.")+'</p><div class="cp-mgrid">'+mcards()+'</div><p class="cp-note">'+T("Estimates use textbook formulas for a circular orbit. They are for learning, not flight certification.","الأرقام تقديرات بمعادلات الكتب لمدار دائري. هي للتعلم وليست اعتماداً للطيران.")+'</p></div></div>';
 root.dir=ar?"rtl":"ltr";
}
function chooser(kind,title){
 var ar=isAr()?1:0,M=MISSIONS[S.d.mission],ids=Object.keys(partsFor(S.d.mission)[kind]);
 return '<fieldset class="cp-f"><legend>'+esc(title)+'</legend><div class="cp-opts">'+ids.map(function(id){var p=partsFor(S.d.mission)[kind][id];var on=S.d[kind]===id;
  var meta=[fmt(p.m,2)+" kg"];if(p.p)meta.push(fmt(p.p,1)+" W");if(p.w)meta=[fmt(p.m,2)+" kg","+"+p.w+" W"];if(p.wh)meta=[fmt(p.m,2)+" kg",p.wh+" Wh"];
  return '<button type="button" class="cp-o'+(on?" on":"")+'" data-k="'+kind+'" data-v="'+id+'" aria-pressed="'+on+'"><b>'+esc(p.n[ar])+'</b><small>'+esc(p.d[ar])+'</small><em>'+meta.join(" · ")+'</em></button>'}).join("")+'</div></fieldset>';
}
function buildDesign(){
 var ar=isAr()?1:0,M=MISSIONS[S.d.mission];
 root.dir=isAr()?"rtl":"ltr";
 root.innerHTML='<div class="cp-in"><div class="cp-top"><div class="cp-brand"><span class="cp-logo" aria-hidden="true">'+M.ic+'</span><div><b>'+esc(M.n[ar])+'</b><small>'+T("Level ","المستوى ")+M.lv+'</small></div></div><button type="button" class="cp-back">'+T("← Missions","← المهمات")+'</button><button type="button" class="cp-x" aria-label="'+T("Close","إغلاق")+'">×</button></div>'+
 '<div class="cp-sum" id="cpSum" aria-live="polite"></div>'+
 '<div class="cp-body cp-work"><div class="cp-col cp-left">'+
 '<section class="cp-card"><h3>'+T("The story","القصة")+'</h3><p>'+esc(M.story[ar])+'</p><ul class="cp-goals">'+M.goals.map(function(g){return '<li>'+esc(g[ar])+'</li>'}).join("")+'</ul></section>'+
 '<section class="cp-card"><h3>1 · '+T("Orbit","المدار")+'</h3><label class="cp-alt" for="cpAlt"><span>'+T("Altitude","الارتفاع")+'</span><output id="cpAltV" dir="ltr"></output></label><input id="cpAlt" type="range" min="'+planetFor(S.d.mission).altMin+'" max="'+planetFor(S.d.mission).altMax+'" step="10" value="'+S.d.alt+'"><div class="cp-scale"><span>'+planetFor(S.d.mission).altMin+' km</span><span>'+planetFor(S.d.mission).altMax+' km</span></div><div class="cp-orb" id="cpOrb"></div></section>'+
 '<section class="cp-card"><h3>2 · '+T("Parts","القطع")+'</h3>'+chooser("payload",T("Payload (the instrument)","الحمولة (الجهاز)"))+chooser("adcs",T("Pointing system","نظام التوجيه"))+chooser("radio",T("Radio","الراديو"))+chooser("solar",T("Solar panels","الألواح الشمسية"))+chooser("battery",T("Battery","البطارية"))+'</section></div>'+
 '<div class="cp-col cp-right"><section class="cp-card cp-stage"><svg id="cpSvg" viewBox="-110 -110 220 220" role="img" aria-label="'+T("Orbit animation","حركة المدار")+'"></svg><div class="cp-num" id="cpNum"></div></section><section class="cp-card"><h3>3 · '+T("Checks","الفحوصات")+'</h3><div id="cpChecks"></div><button type="button" class="cp-launch" id="cpLaunch">🚀 '+T("Launch review","مراجعة الإطلاق")+'</button><div id="cpMsg" aria-live="polite"></div></section></div></div></div>';
 refresh();
}
function refresh(){
 if(!root||!S.d)return;
 var ar=isAr()?1:0,R=evaluate(S.d),o=R.o,PL=planetFor(S.d.mission),isM=MISSIONS[S.d.mission].planet==="mars";S.R=R;
 var v=root.querySelector("#cpAltV");if(v)v.textContent=S.d.alt+" km";
 var num=root.querySelector("#cpNum");
 if(num)num.innerHTML=[[T("Orbit time","زمن الدورة"),fmt(o.T,1)+" min"],[T("Speed","السرعة"),fmt(o.v,2)+" km/s"],[T("Orbits a day","دورات يومياً"),fmt(o.n,1)],[T("In shadow","في الظل"),fmt(o.eclMin,0)+" min"],[T("Total mass","الكتلة"),fmt(R.mass,2)+" / "+fmt(PL.limit,2)+" kg"],[T("Power in / out","الطاقة داخل/خارج"),fmt(R.gen,1)+" / "+fmt(R.cons,1)+" W"],[isM?T("Link to Earth","الاتصال بالأرض"):T("Station in view","مشاهدة المحطة"),fmt(o.contact,0)+" min/"+T("day","يوم")],[T("Lifetime","العمر"),(o.life>=50?">50":fmt(o.life,1))+" "+T("yr","سنة")]].map(function(a){return '<div><span>'+esc(a[0])+'</span><b dir="ltr">'+a[1]+'</b></div>'}).join("");
 var ch=root.querySelector("#cpChecks");
 if(ch)ch.innerHTML=R.checks.map(function(c){
  if(!c.ok)S.seenFail[c.id]=1;else if(S.seenFail[c.id])S.fixed[c.id]=1;
  var why=!c.ok?'<p class="cp-why">💡 '+esc(WHY[c.id][ar])+'</p>':"";
  var val="";if(c.val!==null&&c.lim!==null){val='<em dir="ltr">'+fmt(c.val,c.id==="mass"||c.id==="power"||c.id==="battery"||c.id==="gsd"||c.id==="life"||c.id==="point"?1:0)+" / "+fmt(c.lim,c.id==="mass"||c.id==="power"||c.id==="battery"||c.id==="gsd"||c.id==="life"||c.id==="point"?1:0)+'</em>'}
  return '<div class="cp-c '+(c.ok?"ok":"bad")+'" data-id="'+c.id+'"><i aria-hidden="true">'+(c.ok?"✓":"✗")+'</i><span>'+esc(c.t[ar])+'</span>'+val+why+'</div>'}).join("");
 var sum=root.querySelector("#cpSum");
 if(sum)sum.innerHTML='<div class="cp-sbar"><i style="width:'+(R.pass/R.total*100)+'%"></i></div><b>'+R.pass+' / '+R.total+'</b> '+T("checks passed","فحوصات ناجحة")+(R.ready?' · <span class="ok">'+T("Ready to launch","جاهز للإطلاق")+'</span>':"");
 draw();
}
/* orbit animation: SVG redrawn each frame (small) */
function draw(){
 var svg=root&&root.querySelector("#cpSvg");if(!svg||!S.R)return;
 var o=S.R.o,rp=planetFor(S.d.mission).re,rE=40,rO=rE*(rp+o.h)/rp;rO=Math.min(rO,100);
 var sx=Math.cos(ang),sy=Math.sin(ang);
 /* sun from the left; shadow is a band behind Earth (right side) with half-width rE */
 var px=rO*Math.cos(ang),py=rO*Math.sin(ang),inShadow=(px>0&&Math.abs(py)<rE);
 var tilt=S.R.ready?"#5ef0b8":"#ffd166";
 svg.innerHTML='<defs><radialGradient id="cpE" cx="35%" cy="35%"><stop offset="0" stop-color="#6ee7ff"/><stop offset="1" stop-color="#2447a6"/></radialGradient></defs>'+
 '<rect x="0" y="-'+rE+'" width="110" height="'+(2*rE)+'" fill="#000" opacity=".35"/><text x="-104" y="-98" fill="#ffd166" font-size="9">☀ →</text>'+
 '<circle r="'+rO+'" fill="none" stroke="#ffffff55" stroke-dasharray="2 3"/><circle r="'+rE+'" fill="'+(MISSIONS[S.d.mission].planet==="mars"?"#c1553a":"url(#cpE)")+'"/>'+
 '<g transform="translate('+px+' '+py+')"><rect x="-4" y="-2.5" width="8" height="5" rx="1" fill="'+(inShadow?"#8a93b8":tilt)+'"/><rect x="-11" y="-1.2" width="6" height="2.4" fill="#56e4ff"/><rect x="5" y="-1.2" width="6" height="2.4" fill="#56e4ff"/></g>'+
 (inShadow?'<text x="0" y="-104" text-anchor="middle" fill="#9fb4d8" font-size="9">'+T("eclipse","كسوف")+'</text>':"");
}
function tick(t){
 if(!S.open){raf=0;return}
 var dt=lastT?Math.min(.05,(t-lastT)/1000):0;lastT=t;
 var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
 if(!reduce&&S.R)ang+=dt*(2*Math.PI)/(S.R.o.T/6);   /* 1 orbit per T/6 seconds: faster for low orbits, like the real thing */
 draw();raf=requestAnimationFrame(tick);
}
function startAnim(){if(raf)return;lastT=0;raf=requestAnimationFrame(tick)}

function launch(){
 var R=S.R,msg=root.querySelector("#cpMsg"),ar=isAr()?1:0;
 if(!R.ready){
  var first=root.querySelector(".cp-c.bad");if(first&&first.scrollIntoView)try{first.scrollIntoView({block:"center",behavior:"smooth"})}catch(e){}
  msg.innerHTML='<div class="cp-m bad"><b>'+T("Launch held.","الإطلاق مؤجل.")+'</b> '+T("Fix the red checks first. Each one has a hint.","أصلح الفحوصات الحمراء أولاً. لكل منها تلميح.")+'</div>';return}
 var st=load();st.done=st.done||{};st.done[S.d.mission]={t:Date.now(),alt:S.d.alt,mass:Math.round(R.mass*100)/100};save(st);saveDesign();S.launched=true;
 var learned=Object.keys(S.fixed);
 var name=st.name||"";
 msg.innerHTML='<div class="cp-m win"><b>🚀 '+T("Launch approved! Your satellite is in orbit.","تمت الموافقة على الإطلاق! قمرك في المدار.")+'</b>'+
 '<p>'+(learned.length?T("You solved these trade-offs on the way: ","حللت هذه المقايضات في الطريق: ")+learned.map(function(id){return esc(evaluate(S.d).checks.filter(function(c){return c.id===id})[0].t[ar])}).join(" · ")+".":T("First try. Impressive.","من أول محاولة. رائع."))+'</p>'+
 '<label class="cp-nm">'+T("Your name for the report","اسمك في التقرير")+'<input id="cpName" type="text" maxlength="40" value="'+esc(name)+'" autocomplete="name"></label>'+
 '<div class="cp-row"><button type="button" class="cp-rep">'+T("Download Mission Report","تحميل تقرير المهمة")+'</button><button type="button" class="cp-next">'+T("Next mission →","المهمة التالية ←")+'</button></div>'+
 '<p class="cp-note">'+T("Missions launched: ","المهمات المُطلقة: ")+doneCount()+' / '+Object.keys(MISSIONS).length+'</p></div>';
 try{if(window.FUN&&FUN.award)FUN.award("capstone")}catch(e){}try{window.dispatchEvent(new Event("nj-capstone"))}catch(e){}
}
function report(){
 var d=S.d,R=evaluate(d),M=MISSIONS[d.mission],ar=isAr(),i=ar?1:0,o=R.o;
 var nm=(root.querySelector("#cpName")||{}).value||"";var st=load();st.name=nm;save(st);
 var P=partsFor(d.mission);
 var rows=[["payload",d.payload],["adcs",d.adcs],["radio",d.radio],["solar",d.solar],["battery",d.battery]].map(function(a){var p=P[a[0]][a[1]];return "<tr><td>"+esc(T({payload:"Payload",adcs:"Pointing",radio:"Radio",solar:"Solar",battery:"Battery"}[a[0]],{payload:"الحمولة",adcs:"التوجيه",radio:"الراديو",solar:"الشمس",battery:"البطارية"}[a[0]]))+"</td><td>"+esc(p.n[i])+"</td><td dir=ltr>"+p.m+" kg</td></tr>"}).join("");
 var checks=R.checks.map(function(c){return "<li>"+(c.ok?"✓ ":"✗ ")+esc(c.t[i])+"</li>"}).join("");
 var html='<!doctype html><html lang="'+(ar?"ar":"en")+'" dir="'+(ar?"rtl":"ltr")+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(M.n[i])+' - Mission Report</title><style>body{font:16px/1.6 system-ui,Segoe UI,Tahoma,sans-serif;max-width:760px;margin:24px auto;padding:0 18px;color:#14203d}h1{margin:0}.s{color:#566}table{border-collapse:collapse;width:100%;margin:12px 0}td{border-bottom:1px solid #dde;padding:6px 8px}.g{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.g div{background:#f1f5ff;border-radius:10px;padding:8px 12px}.g b{display:block;font-size:20px}ul{padding-inline-start:20px}.st{display:inline-block;border:3px solid #1b8a5a;color:#1b8a5a;font-weight:800;padding:4px 14px;border-radius:8px;transform:rotate(-4deg);margin:10px 0}@media print{body{margin:0}}</style><body>'+
 '<h1>'+esc(M.ic+" "+M.n[i])+'</h1><p class="s">'+T("Mission Report · Nujoom Mission Lab","تقرير المهمة · معمل مهمات نجوم")+'</p><p>'+esc(nm?T("Designed by ","صمّمها ")+nm:"")+' · '+new Date().toISOString().slice(0,10)+'</p><div class="st">'+T("LAUNCH APPROVED","تمت الموافقة على الإطلاق")+'</div><p>'+esc(M.story[i])+'</p>'+
 '<h2>'+T("Orbit","المدار")+'</h2><div class="g"><div>'+T("Altitude","الارتفاع")+'<b dir=ltr>'+d.alt+' km</b></div><div>'+T("Orbit time","زمن الدورة")+'<b dir=ltr>'+fmt(o.T,1)+' min</b></div><div>'+T("Speed","السرعة")+'<b dir=ltr>'+fmt(o.v,2)+' km/s</b></div><div>'+T("Lifetime","العمر")+'<b dir=ltr>'+fmt(o.life,1)+' '+T("years","سنة")+'</b></div></div>'+
 '<h2>'+T("Design","التصميم")+'</h2><table>'+rows+'<tr><td><b>'+T("Total mass","الكتلة الكلية")+'</b></td><td></td><td dir=ltr><b>'+fmt(R.mass,2)+' / '+fmt(planetFor(d.mission).limit,2)+' kg</b></td></tr></table>'+
 '<h2>'+T("Budgets","الموازنات")+'</h2><div class="g"><div>'+T("Power generated","الطاقة المولدة")+'<b dir=ltr>'+fmt(R.gen,1)+' W</b></div><div>'+T("Power used","الطاقة المستخدمة")+'<b dir=ltr>'+fmt(R.cons,1)+' W</b></div><div>'+T("Eclipse per orbit","الكسوف في الدورة")+'<b dir=ltr>'+fmt(o.eclMin,0)+' min</b></div><div>'+T("Data sent per day","البيانات المرسلة يومياً")+'<b dir=ltr>'+fmt(R.capMB,0)+' MB</b></div></div>'+
 '<h2>'+T("Checks passed","الفحوصات الناجحة")+'</h2><ul>'+checks+'</ul><p class="s">'+T("Estimates from textbook formulas for a circular orbit, for learning only.","تقديرات بمعادلات الكتب لمدار دائري، للتعلم فقط.")+'</p></body></html>';
 var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([html],{type:"text/html"}));a.download="mission-report-"+d.mission+".html";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);
}

function pick(k,v){var PS=partsFor(S.d.mission);if(!PS[k]||!PS[k][v])return;S.d[k]=v;S.launched=false;
 var b=root.querySelectorAll('.cp-o[data-k="'+k+'"]');for(var i=0;i<b.length;i++){var on=b[i].dataset.v===v;b[i].classList.toggle("on",on);b[i].setAttribute("aria-pressed",on)}
 var m=root.querySelector("#cpMsg");if(m)m.innerHTML="";saveDesign();refresh()}
function chooseMission(k){S.mission=k;S.d=designFor(k);S.fixed={};S.seenFail={};S.launched=false;buildDesign();startAnim();var h=root.querySelector(".cp-back");if(h)try{h.focus({preventScroll:true})}catch(e){}}
function home(){S.mission=null;S.d=null;buildHome()}

function onClick(e){
 if(!S.open||!root)return;var t=e.target;if(!t.closest)return;
 if(t.closest(".cp-x")){close();return}
 if(!root.contains(t))return;
 if(t.closest(".cp-back")){home();return}
 var mc=t.closest(".cp-mc");if(mc){chooseMission(mc.dataset.m);return}
 var o=t.closest(".cp-o");if(o){pick(o.dataset.k,o.dataset.v);return}
 if(t.closest(".cp-launch")){launch();return}
 if(t.closest(".cp-rep")){report();return}
 if(t.closest(".cp-next")){var ks=Object.keys(MISSIONS),dm=doneMap(),n=ks.filter(function(k){return !dm[k]})[0];if(n)chooseMission(n);else home();return}
}
function onInput(e){var t=e.target;if(!S.open||!t||t.id!=="cpAlt")return;S.d.alt=+t.value;S.launched=false;var m=root.querySelector("#cpMsg");if(m)m.innerHTML="";saveDesign();refresh()}
function onKey(e){if(S.open&&e.key==="Escape")close()}

function open(m){
 S.opener=document.activeElement;if(!S.open)S.prevHash=location.hash&&location.hash!=="#capstone"?location.hash:"#home";
 if(!root){root=document.createElement("div");root.id="capLab";root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");root.setAttribute("aria-label",T("Mission Capstone","مشروع المهمة"));document.body.appendChild(root)}
 S.open=true;
 if(m&&MISSIONS[m])chooseMission(m);else if(S.mission)buildDesign();else buildHome();
 root.classList.add("on");document.documentElement.classList.add("cp-open");startAnim();
 try{if(location.hash!=="#capstone")window.history.replaceState(null,"","#capstone")}catch(e){}
 var f=root.querySelector(".cp-x");if(f)setTimeout(function(){try{f.focus({preventScroll:true})}catch(e){}},50);
}
function close(){
 if(!root)return;S.open=false;root.classList.remove("on");document.documentElement.classList.remove("cp-open");
 try{if(location.hash==="#capstone")window.history.replaceState(null,"",S.prevHash||"#home")}catch(e){}
 try{if(S.opener&&S.opener.focus)S.opener.focus()}catch(e){}
}
function rerender(){if(!S.open||!root)return;if(S.mission)buildDesign();else buildHome()}
document.addEventListener("click",onClick);document.addEventListener("input",onInput);document.addEventListener("keydown",onKey);
try{(window.EXT_RENDER=window.EXT_RENDER||[]).push(rerender)}catch(e){}
window.addEventListener("hashchange",function(){if(location.hash==="#capstone"&&!S.open)open()});
window.njCapstone={open:open,close:close,evaluate:evaluate,orbit:orbit,PARTS:PARTS,MARS_PARTS:MARS_PARTS,partsFor:partsFor,MISSIONS:MISSIONS};
if(location.hash==="#capstone")setTimeout(function(){open()},400);
})();
