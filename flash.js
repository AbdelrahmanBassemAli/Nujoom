/* Flashcards: Q&A flip cards, "Got it" / "Again", per track, kid wording in Kids mode. localStorage only (nj-fc-<track>). */
(function(){
"use strict";
var D=document;
/* card: [qEN, aEN, qAR, aAR, kidQEN, kidAEN, kidQAR, kidAAR] */
var DECKS={
robotics:{c:"#56e4ff",en:"Robotics",ar:"الروبوتات",k:["Robot Workshop","ورشة الروبوت"],cards:[
["What does GPIO stand for?","General Purpose Input Output: pins a board can read or control.","ماذا يعني GPIO؟","أطراف إدخال وإخراج عامة يستطيع المتحكم قراءتها أو التحكم بها.","What is a GPIO pin?","A little pin on the board that can turn things on or listen to a button.","ما هو طرف GPIO؟","طرف صغير في اللوحة يشغّل الأشياء أو يستمع إلى زر."],
["Why does an LED need a resistor?","To limit the current so the LED does not burn out.","لماذا يحتاج LED إلى مقاومة؟","لتحدّ من التيار فلا يحترق الـLED.","Why does an LED need a resistor?","It keeps the light from getting too much power and breaking.","لماذا يحتاج المصباح إلى مقاومة؟","لأنها تمنع وصول طاقة زائدة تُتلف المصباح."],
["What is Ohm's law?","V = I x R: voltage equals current times resistance.","ما قانون أوم؟","V = I × R: الجهد يساوي التيار مضروبًا في المقاومة.","What does a resistor do?","It slows the electricity down, like a narrow pipe slows water.","ماذا تفعل المقاومة؟","تبطّئ الكهرباء كما يبطّئ الأنبوب الضيق الماء."],
["What does PWM do?","It switches a pin on and off very fast; the on-time ratio acts like an analog level.","ماذا تفعل PWM؟","تفتح الطرف وتغلقه بسرعة كبيرة، ونسبة زمن التشغيل تعمل كمستوى تماثلي.","How can a light get dimmer with code?","Blink it super fast. The longer it stays off, the dimmer it looks.","كيف نُخفّت الضوء بالكود؟","نجعله يومض بسرعة كبيرة. كلما طال إطفاؤه بدا أخفت."],
["What is a pull-up resistor?","It holds an input pin at HIGH until a button pulls it to ground.","ما مقاومة pull-up؟","تُبقي طرف الإدخال على HIGH حتى يوصله الزر بالأرضي.","Why do buttons need help?","Without help the pin guesses. A small resistor tells it what to read.","لماذا يحتاج الزر إلى مساعدة؟","من دونها يخمّن الطرف. المقاومة الصغيرة تخبره بما يقرأ."],
["What is debouncing?","Ignoring the fast flicker of a real button for about 20 to 50 ms after a press.","ما هو debouncing؟","تجاهل ارتعاش الزر الحقيقي السريع نحو 20 إلى 50 ملي ثانية بعد الضغطة.","Why can one press count as five?","The button shakes for a moment. We wait a tiny bit before counting.","لماذا قد تُحسب ضغطة واحدة خمسًا؟","لأن الزر يرتجف لحظة. ننتظر قليلًا قبل العدّ."],
["What do the P, I and D in PID mean?","P: push by the error now. I: fix the built-up error. D: calm things by watching how fast error changes.","ماذا تعني P وI وD في PID؟","P: دفع بقدر الخطأ الآن. I: تصحيح الخطأ المتراكم. D: تهدئة بمراقبة سرعة تغيّر الخطأ.","How does a robot stay on target?","It checks how far it is, then fixes a little, again and again.","كيف يبقى الروبوت على الهدف؟","يفحص بعده عن الهدف ثم يصحّح قليلًا مرة بعد مرة."],
["What is the difference between = and == in Python?","= stores a value, == compares two values.","ما الفرق بين = و== في بايثون؟","= تخزّن قيمة، و== تقارن قيمتين.","What is a variable?","A box with a name where the computer keeps something.","ما المتغير؟","صندوق له اسم يحفظ فيه الحاسوب شيئًا."]]},
space:{c:"#ac8bff",en:"Space & Orbits",ar:"الفضاء والمدارات",k:["Planet Lab","معمل الكواكب"],cards:[
["Which orbit hovers over one spot on Earth?","Geostationary orbit (GEO), about 35,786 km up.","أي مدار يبقى فوق نقطة واحدة من الأرض؟","المدار الثابت بالنسبة للأرض GEO على ارتفاع نحو 35,786 كم.","Which satellite stays above the same place?","One very high up, where a trip around Earth takes a whole day.","أي قمر يبقى فوق المكان نفسه؟","قمر مرتفع جدًا تستغرق دورته حول الأرض يومًا كاملًا."],
["Does a higher orbit mean faster or slower?","Slower. Higher orbits have lower speed and a longer period.","هل المدار الأعلى أسرع أم أبطأ؟","أبطأ. المدارات الأعلى سرعتها أقل وزمنها أطول.","Is a high satellite fast or slow?","Slower. It has a longer way around and moves gently.","هل القمر العالي سريع أم بطيء؟","أبطأ. طريقه أطول ويتحرك بهدوء."],
["How long is one orbit of the ISS?","About 92 minutes, at roughly 400 km.","كم تستغرق دورة محطة الفضاء الدولية؟","نحو 92 دقيقة عند ارتفاع 400 كم تقريبًا.","How fast does the space station go around Earth?","One trip takes about an hour and a half.","ما سرعة دوران محطة الفضاء حول الأرض؟","الدورة الواحدة تستغرق نحو ساعة ونصف."],
["What is escape velocity from Earth?","About 11.2 km/s: enough to leave for good with no more fuel.","ما سرعة الإفلات من الأرض؟","نحو 11.2 كم/ث: تكفي للابتعاد نهائيًا دون وقود إضافي.","What speed lets a rocket leave Earth?","Super fast, about 11 kilometers every second.","ما السرعة التي تترك بها الصواريخ الأرض؟","سرعة كبيرة جدًا، نحو 11 كيلومترًا في الثانية."],
["How many satellites does a GPS fix need, and why?","Four: three for position and one to correct the receiver clock.","كم قمرًا يحتاج GPS لتحديد الموقع ولماذا؟","أربعة: ثلاثة للموقع وواحد لتصحيح ساعة المستقبِل.","How many satellites find you on a map?","Four. Three find where you are, one fixes the clock.","كم قمرًا يجد موقعك على الخريطة؟","أربعة. ثلاثة تجد مكانك وواحد يصحّح الساعة."],
["What is the Doppler shift?","The frequency change when a source and listener move closer or apart.","ما إزاحة دوبلر؟","تغيّر التردد حين يقترب المصدر والمستمع أو يبتعدان.","Why does an ambulance sound change?","It sounds higher coming closer and lower going away.","لماذا يتغيّر صوت سيارة الإسعاف؟","يبدو أحدّ عند الاقتراب وأخفض عند الابتعاد."],
["What is a CubeSat?","A small standard satellite built from 10 cm cubes called units (1U).","ما القمر الصغير CubeSat؟","قمر صغير قياسي مبني من مكعبات 10 سم تسمى وحدات (1U).","What is a CubeSat?","A tiny satellite shaped like a box about as big as your hand.","ما القمر الصغير؟","قمر صناعي صغير على شكل صندوق بحجم كفّ اليد تقريبًا."],
["Why is space debris dangerous?","It flies at about 7 km/s, so even a paint fleck hits like a bullet.","لماذا حطام الفضاء خطير؟","يطير بنحو 7 كم/ث، فحتى رقاقة دهان تضرب كالرصاصة.","Why is space junk a problem?","It moves so fast that even a tiny piece can hurt a satellite.","لماذا خردة الفضاء مشكلة؟","تتحرك بسرعة كبيرة فيؤذي حتى جزء صغير القمر الصناعي."]]}
};
var ORDER=["robotics","space"];
function ar(){try{return localStorage.getItem("lab-lang")==="ar"}catch(e){return false}}
function kid(){try{return localStorage.getItem("nj-aud")==="kid"}catch(e){return false}}
function T(e,a){return ar()?a:e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function known(t){try{var a=JSON.parse(localStorage.getItem("nj-fc-"+t)||"[]");return Array.isArray(a)?a:[]}catch(e){return[]}}
function save(t,a){try{localStorage.setItem("nj-fc-"+t,JSON.stringify(a))}catch(e){}}
function txt(c,i){var k=kid(),a=ar();var base=a?2:0;return k?c[(a?6:4)+i]:c[base+i]}
function dname(t){var d=DECKS[t];return ar()?(kid()?d.k[1]:d.ar):(kid()?d.k[0]:d.en)}
var st={deck:null,i:0,flip:false,queue:[]};
function ov(){var o=D.getElementById("njFlash");if(!o){o=D.createElement("div");o.id="njFlash";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");D.body.appendChild(o)}o.dir=ar()?"rtl":"ltr";o.classList.add("on");return o}
function head(t){return '<div class="pf-h"><b>'+t+'</b><button type="button" class="pf-x" aria-label="'+T("Close","إغلاق")+'">\u00d7</button></div>'}
function menu(){
 var o=ov();
 o.innerHTML='<div class="pf-in">'+head(T("Flashcards","البطاقات"))+'<p class="fc-sub">'+T(kid()?"Flip a card, then tell Najm if you got it.":"Flip the card, then mark whether you knew it.",kid()?"اقلب البطاقة ثم أخبر نجم هل عرفتها.":"اقلب البطاقة ثم حدّد هل كنت تعرفها.")+'</p>'+
 ORDER.map(function(t){var d=DECKS[t],n=d.cards.length,g=known(t).length;return '<button type="button" class="fc-deck" style="--c:'+d.c+'" data-deck="'+t+'"><i>'+(window.njLabArt?njLabArt(t):"")+'</i><span><b>'+esc(dname(t))+'</b><small>'+g+'/'+n+' '+T("known","معروفة")+'</small><u><s style="width:'+Math.round(100*g/n)+'%"></s></u></span></button>'}).join("")+
 '<p class="fc-sub">'+T("More tracks are coming soon.","مسارات أخرى قريبًا.")+'</p></div>';
}
function start(t){var k=known(t);st.deck=t;st.queue=[];DECKS[t].cards.forEach(function(c,i){if(k.indexOf(i)<0)st.queue.push(i)});st.flip=false;card()}
function card(){
 var t=st.deck,d=DECKS[t],o=ov();
 if(!st.queue.length){var all=known(t).length===d.cards.length;
  o.innerHTML='<div class="pf-in">'+head(esc(dname(t)))+'<div class="fc-done"><b>'+(all?T("All cards known!","عرفت كل البطاقات!"):T("Round finished","انتهت الجولة"))+'</b><p>'+known(t).length+'/'+d.cards.length+' '+T("known","معروفة")+'</p></div><button type="button" class="pf-btn" data-act="restart">'+T("Start over","ابدأ من جديد")+'</button><button type="button" class="pf-btn" data-act="menu">'+T("Back to decks","العودة إلى المجموعات")+'</button></div>';return}
 var c=d.cards[st.queue[0]],n=d.cards.length;
 o.innerHTML='<div class="pf-in">'+head(esc(dname(t)))+'<p class="fc-sub">'+T("Card","بطاقة")+' '+(n-st.queue.length+1)+'/'+n+'</p>'+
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
 if(a==="got"){var k=known(st.deck),i=st.queue.shift();if(k.indexOf(i)<0)k.push(i);save(st.deck,k);st.flip=false;card()}
 if(a==="again"){st.queue.push(st.queue.shift());st.flip=false;card()}
 if(a==="restart"){save(st.deck,[]);start(st.deck)}
 if(a==="menu")menu();
});
D.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
window.njFlashOpen=menu;
})();
