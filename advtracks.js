/* Advanced adult tracks: shared pieces (home-card art, course objectives, level strip). Each track lives in its own file. */
(function(){
"use strict";
const svg=(c,body)=>`<svg viewBox="0 0 320 180" aria-hidden="true"><defs><linearGradient id="adg${c.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050818"/><stop offset="1" stop-color="#101a3a"/></linearGradient></defs><rect width="320" height="180" fill="url(#adg${c.slice(1)})"/>${body}</svg>`;
window.ADV_IMG=window.ADV_IMG||{};
window.ADV_IMG.orbmech=svg("#ffb347",'<circle cx="160" cy="90" r="22" fill="#2a6fd6"/><ellipse cx="160" cy="90" rx="110" ry="42" fill="none" stroke="#5cf2a0" stroke-width="2.2" transform="rotate(-18 160 90)"/><ellipse cx="160" cy="90" rx="60" ry="24" fill="none" stroke="#ffd479" stroke-width="1.6" stroke-dasharray="4 5" transform="rotate(-18 160 90)"/><circle cx="262" cy="62" r="5" fill="#ffb347"/><circle cx="58" cy="118" r="4" fill="#fff"/>');
window.ADV_IMG.ctrlest=svg("#ff7ad9",'<path d="M20 130 C60 130 70 40 110 40 S150 120 190 90 S240 60 300 60" fill="none" stroke="#5cf2a0" stroke-width="3"/><path d="M20 60h280" stroke="#cfeeff" stroke-width="1.5" stroke-dasharray="5 5"/><circle cx="110" cy="40" r="4" fill="#ffd479"/><rect x="26" y="140" width="268" height="6" rx="3" fill="#ff7ad9" opacity=".5"/>');
window.ADV_OBJ=window.ADV_OBJ||{};
window.ADV_OBJ.orbmech={a:{en:["Describe any Earth orbit with conic-section, energy and angular-momentum relations, and convert between state vectors and orbital elements.","Solve Kepler's equation numerically to find a satellite's position at any time.","Plan Hohmann, bi-elliptic and plane-change manoeuvres and turn the Δv into propellant mass.","Explain J2, drag and the Moon and Sun, and design sun-synchronous and Molniya orbits.","Handle rendezvous, interplanetary patched-conic paths, orbit determination and Lagrange points, with honest error bars."],ar:["وصف أي مدار حول الأرض بعلاقات المقاطع المخروطية والطاقة والزخم الزاوي، والتحويل بين متجهات الحالة والعناصر المدارية.","حل معادلة كبلر عدديًا لإيجاد موضع القمر الصناعي في أي لحظة.","تخطيط مناورات هومان والثنائي الإهليلج وتغيير المستوى وتحويل Δv إلى كتلة وقود.","شرح J2 والسحب والقمر والشمس، وتصميم مدارات متزامنة مع الشمس ومدارات مولنيا.","التعامل مع اللقاء والمسارات بين الكواكب بالمخروطيات المتصلة وتحديد المدار ونقاط لاغرانج مع هوامش خطأ صادقة."]},k:{en:[],ar:[]}};
window.ADV_OBJ.ctrlest={a:{en:["Model a spacecraft axis and read stability from poles, damping and step-response metrics.","Tune a PID loop, guard it against windup and saturation, and read gain and phase margins.","Design state feedback and an LQR from a cost, and choose sample rates for digital control.","Build a complementary filter and a Kalman filter and tune Q and R from the innovation.","Extend to an EKF, check observability, and close a pointing loop from an estimated state."],ar:["نمذجة محور مركبة فضائية وقراءة الاستقرار من الأقطاب والتخميد ومقاييس استجابة الخطوة.","ضبط حلقة PID وحمايتها من التراكم والتشبع وقراءة هوامش الكسب والطور.","تصميم تغذية راجعة للحالة و LQR من دالة كلفة، واختيار معدلات أخذ العينات للتحكم الرقمي.","بناء مرشح متتام ومرشح كالمان وضبط Q وR من الابتكار.","التوسع إلى EKF وفحص إمكانية الرصد وإغلاق حلقة توجيه من حالة مقدَّرة."]},k:{en:[],ar:[]}};
window.ADV_IMG.satml=svg("#7cf0ff",'<rect x="30" y="30" width="70" height="70" rx="6" fill="none" stroke="#7cf0ff" stroke-width="2"/><path d="M30 65h70M65 30v70" stroke="#7cf0ff" opacity=".4"/><circle cx="160" cy="45" r="9" fill="#ffd479"/><circle cx="160" cy="95" r="9" fill="#ffd479"/><circle cx="220" cy="70" r="9" fill="#5cf2a0"/><path d="M100 65L151 47M100 65L151 93M169 47L211 66M169 93L211 74" stroke="#cfeeff" stroke-width="1.5"/>');
window.ADV_OBJ.satml={a:{en:["Frame a satellite ML task with the right labels, metric and baseline.","Turn multispectral imagery into tensors, and compute indices such as NDVI.","Explain gradient descent and train a neuron by hand, then understand CNNs and U-Nets.","Evaluate with region-based splits and measure IoU, Dice, precision and recall.","Detect telemetry anomalies, size a model for the edge, and decide when to use pretrained models."],ar:["صياغة مهمة تعلم آلي للأقمار بالتسميات والمقياس وخط الأساس الصحيحة.","تحويل صور متعددة الأطياف إلى مصفوفات وحساب مؤشرات مثل NDVI.","شرح الانحدار المتدرج وتدريب عصبون يدويًا ثم فهم CNN وU-Net.","التقييم بتقسيمات حسب المنطقة وقياس IoU و Dice والدقة (precision) والاستدعاء.","كشف شذوذ القياسات وتحجيم نموذج للحافة وتقرير متى تُستخدم النماذج المدرَّبة مسبقًا."]},k:{en:[],ar:[]}};
})();
/* Per-course level strip: a clear label for every adult course. */
(function(){
const D={
/* Declared prerequisites per lab. Advanced labs name what is NOT taught here and
   point at the primer lessons in Space Math & Physics (matrices/eigenvalues, Bayes). */
robotics:{en:"Prerequisites: none. Safety and electronics come first; an Arduino Uno or Raspberry Pi is optional, only for the build projects.",ar:"المتطلبات السابقة: لا شيء. السلامة والإلكترونيات أولًا؛ وأردوينو أونو أو راسبيري باي اختياري، لمشاريع البناء فقط."},
space:{en:"Prerequisites: school maths. No coding needed.",ar:"المتطلبات السابقة: رياضيات مدرسية. لا حاجة إلى برمجة."},
ai:{en:"Prerequisites: basic Python helps (the first Robotics lessons cover it) and school maths.",ar:"المتطلبات السابقة: تفيد بايثون الأساسية (تغطيها دروس الروبوتات الأولى) ورياضيات مدرسية."},
cubesat:{en:"Prerequisites: Orbits & Space helps; school maths.",ar:"المتطلبات السابقة: يفيد قسم المدارات والفضاء؛ ورياضيات مدرسية."},
rover:{en:"Prerequisites: none.",ar:"المتطلبات السابقة: لا شيء."},
rsense:{en:"Prerequisites: none; school maths for the index formulas.",ar:"المتطلبات السابقة: لا شيء؛ ورياضيات مدرسية لمعادلات المؤشرات."},
astro:{en:"Prerequisites: none.",ar:"المتطلبات السابقة: لا شيء."},
speng:{en:"Prerequisites: Orbits & Space or CubeSat Design helps; school physics.",ar:"المتطلبات السابقة: يفيد قسما المدارات والفضاء أو تصميم الكيوبسات؛ وفيزياء مدرسية."},
uae:{en:"Prerequisites: none.",ar:"المتطلبات السابقة: لا شيء."},
mphys:{lv:"i",en:"Prerequisites: school algebra. Vectors, calculus, matrices/eigenvalues and Bayes are taught here as intuition — this lab is the bridge to the advanced labs.",ar:"المتطلبات السابقة: جبر مدرسي. تُدرَّس هنا المتجهات والتفاضل والتكامل والمصفوفات والقيم الذاتية وبايز كحدس — هذا المعمل هو الجسر إلى المعامل المتقدمة."},
wx:{en:"Prerequisites: none; Orbits & Space helps.",ar:"المتطلبات السابقة: لا شيء؛ ويفيد قسم المدارات والفضاء."},
sdata:{lv:"i",en:"Prerequisites: basic Python (pandas is introduced here). The AI in Python lab first helps.",ar:"المتطلبات السابقة: بايثون الأساسية (تُقدَّم pandas هنا). ويفيد معمل الذكاء الاصطناعي ببايثون أولًا."},
gnav:{lv:"i",en:"Prerequisites: school maths and vectors. Honest warning: the pseudorange, RTK/PPP and Kalman lessons are university-level and labelled Advanced.",ar:"المتطلبات السابقة: رياضيات مدرسية ومتجهات. تحذير صريح: دروس المدى الزائف وRTK/PPP وكالمان بمستوى جامعي وموسومة متقدم."},
orbmech:{lv:"a",go:"mphys",en:"Prerequisites (external, not taught in full here): vectors, calculus and basic Python. The primer lessons in Space Math & Physics cover matrices/eigenvalues intuition; beyond that, bring university maths from outside. About 8 to 10 hours with the lab and practice.",ar:"المتطلبات السابقة (خارجية، لا تُدرَّس كاملة هنا): المتجهات والتفاضل والتكامل وبايثون الأساسية. دروس التمهيد في رياضيات وفيزياء الفضاء تغطي حدس المصفوفات والقيم الذاتية؛ وما بعد ذلك أحضره من رياضيات جامعية خارجية. نحو 8 إلى 10 ساعات مع المعمل والتمارين."},
ctrlest:{lv:"a",go:"mphys",en:"Prerequisites (external, not taught in full here): calculus, linear algebra and Python; orbital mechanics helps. The primer lessons in Space Math & Physics cover matrices/eigenvalues and Bayes intuition only — full linear algebra and probability are university material to bring from outside. About 8 to 10 hours with the lab and practice.",ar:"المتطلبات السابقة (خارجية، لا تُدرَّس كاملة هنا): التفاضل والتكامل والجبر الخطي وبايثون؛ وتفيد ميكانيكا المدارات. دروس التمهيد في رياضيات وفيزياء الفضاء تغطي حدس المصفوفات والقيم الذاتية وبايز فقط — والجبر الخطي والاحتمالات الكاملة مادة جامعية تُحضر من الخارج. نحو 8 إلى 10 ساعات مع المعمل والتمارين."},
satml:{lv:"a",go:"mphys",en:"Prerequisites (external, not taught in full here): Python, probability and linear algebra. The primer lessons in Space Math & Physics cover matrices/eigenvalues and Bayes intuition only — full probability and linear algebra are university material to bring from outside. About 8 to 10 hours with the lab and practice.",ar:"المتطلبات السابقة (خارجية، لا تُدرَّس كاملة هنا): بايثون والاحتمالات والجبر الخطي. دروس التمهيد في رياضيات وفيزياء الفضاء تغطي حدس المصفوفات والقيم الذاتية وبايز فقط — والاحتمالات والجبر الخطي الكاملان مادة جامعية تُحضر من الخارج. نحو 8 إلى 10 ساعات مع المعمل والتمارين."}};
const ALL=["robotics","space","ai","cubesat","rover","rsense","astro","speng","uae","mphys","wx","sdata","gnav","orbmech","ctrlest","satml"];
function strip(){
  const ar=typeof LANG!=="undefined"&&LANG==="ar",kid=typeof window.kidMode==="function"&&window.kidMode();
  const T=(k,d)=>(STR[LANG]&&STR[LANG][k])||d;
  ALL.forEach(a=>{const area=document.getElementById("area-"+a);if(!area)return;
    const old=area.querySelector(".course-lv");if(old)old.remove();
    const d=D[a];if(!d)return;
    const adv=d.lv==="a";
    const label=adv?T("lvA","Advanced"):d.lv==="i"?T("lvI","Intermediate")+" \u2192 "+T("lvA","Advanced"):T("lvB","Beginner")+" \u2192 "+T("lvA","Advanced");
    const txt=d[ar?"ar":"en"];
    const el=document.createElement("div");el.className="course-lv";
    el.innerHTML="<b>"+(ar?"مستوى الكورس: ":"Course level: ")+"</b><em class=\"lv lv-"+(d.lv||"i")+"\">"+label+"</em> <span>"+txt+"</span>"+(d.go?' <a href="#'+d.go+'">'+(ar?"دروس التمهيد ←":"Primer lessons \u2192")+"</a>":"");
    const o=area.querySelector(".course-obj");if(o)o.insertAdjacentElement("afterend",el);else area.insertBefore(el,area.firstChild);
  });
}
const st=document.createElement("style");st.textContent=".course-lv{margin:-4px 0 14px;padding:8px 14px;border-radius:12px;background:rgba(255,255,255,.05);font-size:.92rem}.course-lv span{opacity:.85}";document.head.appendChild(st);
if(window.EXT_RENDER)window.EXT_RENDER.push(strip);
setTimeout(strip,300);
})();
