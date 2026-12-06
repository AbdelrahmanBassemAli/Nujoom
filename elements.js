"use strict";
/* Orbital elements lab + Curtis-based lessons and quiz (EN + MSA).
   Reference: H. D. Curtis, Orbital Mechanics for Engineering Students, 4th ed.
   Ch.2 The Two-Body Problem: 2.4 orbit formulas, 2.5 energy law, 2.6 circular, 2.7 elliptical, 2.8 parabolic, 2.9 hyperbolic.
   Ch.4 Orbits in Three Dimensions: 4.4 Orbital elements and the state vector. */
(function(){
const CURTIS="https://www.educate.elsevier.com/book/details/9780128240250";
const CTI="Orbital Mechanics for Engineering Students";
const TX={
 en:{title:"Orbital elements lab",hint:"Drag the sliders to change the six orbital elements and watch the orbit move in 3D. Drag the picture to turn the view. Based on Curtis, Ch.2 and Ch.4.",
  a:"Size a (semi-major axis)",rpl:"Periapsis radius (the orbit is open)",e:"Eccentricity e",i:"Inclination i",om:"RAAN Ω",w:"Argument of perigee ω",nu:"True anomaly ν",
  pc:"Circular",pi:"ISS-like",pm:"Molniya",pp:"Parabola",ph:"Hyperbola",
  type:"Orbit type",circ:"Circular (e = 0)",ell:"Elliptical (0 < e < 1)",par:"Parabolic (e = 1)",hyp:"Hyperbolic (e > 1)",
  rp:"Periapsis radius",ra:"Apoapsis radius",per:"Period",r:"Distance now",en:"Energy",bound:"bound (negative)",zero:"zero: escape speed",pos:"positive: leaves with speed to spare",
  infa:"infinite",none:"none (it does not return)",min:"min",h:"h",crash:"The periapsis is inside the Earth, so this orbit would crash.",
  note:"First five elements fix the orbit. Only ν changes as time passes."},
 ar:{title:"مختبر العناصر المدارية",hint:"حرّك المنزلقات لتغيّر العناصر المدارية الستة وشاهد المدار يتحرك في ثلاثة أبعاد. اسحب الصورة لتدير زاوية الرؤية. مبني على كيرتس، الفصل 2 والفصل 4.",
  a:"الحجم a (نصف المحور الأكبر)",rpl:"نصف قطر الحضيض (المدار مفتوح)",e:"اللامركزية e",i:"الميل i",om:"المطلع المستقيم للعقدة الصاعدة Ω",w:"وسيطة الحضيض ω",nu:"الشذوذ الحقيقي ν",
  pc:"دائري",pi:"مثل المحطة الدولية",pm:"مولنيا",pp:"قطع مكافئ",ph:"قطع زائد",
  type:"نوع المدار",circ:"دائري (e = 0)",ell:"قطع ناقص (0 < e < 1)",par:"قطع مكافئ (e = 1)",hyp:"قطع زائد (e > 1)",
  rp:"نصف قطر الحضيض",ra:"نصف قطر الأوج",per:"زمن الدورة",r:"البعد الآن",en:"الطاقة",bound:"مرتبط (سالبة)",zero:"صفر: سرعة الإفلات",pos:"موجبة: يغادر بسرعة فائضة",
  infa:"لا نهائي",none:"لا يوجد (لا يعود)",min:"د",h:"س",crash:"الحضيض داخل الأرض، فهذا المدار سيصطدم بها.",
  note:"العناصر الخمسة الأولى تحدد المدار. وحده ν يتغير مع الزمن."}
};
const S={a:12000,e:0.3,i:50,om:40,w:60,nu:100,az:-35,el:28};
const D=Math.PI/180,MU=398600.4418,RE=6378.137;
const L=()=>TX[(typeof LANG!=="undefined"&&LANG==="ar")?"ar":"en"];
const W=640,H=420;let ctx=null;
function geo(){
  const e=S.e;let rp,a,p;
  if(e<1){a=S.a;rp=a*(1-e);p=a*(1-e*e)}else{rp=S.a;p=rp*(1+e);a=e===1?Infinity:rp/(1-e)}
  let nmin=0,nmax=2*Math.PI,ra=null;
  if(e<1)ra=a*(1+e);else{
    const Rc=5*rp;let c=(p/Rc-1)/e;c=Math.max(-1,Math.min(1,c));nmax=Math.acos(c);nmin=-nmax;
  }
  return{e,rp,a,p,ra,nmin,nmax};
}
function nuNow(g){return g.e<1?S.nu*D:g.nmin+(S.nu/360)*(g.nmax-g.nmin)}
function rot(v){
  const [x,y,z]=v,co=Math.cos(S.om*D),so=Math.sin(S.om*D),ci=Math.cos(S.i*D),si=Math.sin(S.i*D),cw=Math.cos(S.w*D),sw=Math.sin(S.w*D);
  const x1=cw*x-sw*y,y1=sw*x+cw*y,z1=z;
  const x2=x1,y2=ci*y1-si*z1,z2=si*y1+ci*z1;
  return[co*x2-so*y2,so*x2+co*y2,z2];
}
function orbPt(g,nu){const r=g.p/(1+g.e*Math.cos(nu));return rot([r*Math.cos(nu),r*Math.sin(nu),0])}
function view(v){
  const ca=Math.cos(S.az*D),sa=Math.sin(S.az*D),ce=Math.cos(S.el*D),se=Math.sin(S.el*D);
  const x1=ca*v[0]-sa*v[1],y1=sa*v[0]+ca*v[1];
  return[x1,v[2]*ce+y1*se,y1*ce-v[2]*se];
}
function draw(){
  if(!ctx)return;const T=L(),g=geo(),c=ctx;
  const cs=getComputedStyle(document.body),fg=cs.color||"#888";
  c.clearRect(0,0,W,H);
  const Rv=Math.max(g.e<1?g.ra:5*g.rp,RE*1.3),sc=(H/2-26)/Rv,cx=W/2,cy=H/2+4;
  const P=v=>{const q=view(v);return[cx+q[0]*sc,cy-q[1]*sc]};
  // equatorial plane
  c.save();c.strokeStyle="rgba(140,150,170,.55)";c.setLineDash([5,5]);c.lineWidth=1;c.beginPath();
  for(let k=0;k<=96;k++){const t=k/96*2*Math.PI,q=P([Rv*Math.cos(t),Rv*Math.sin(t),0]);k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}
  c.stroke();c.setLineDash([]);
  // axes
  const X=P([Rv*1.08,0,0]);c.strokeStyle="rgba(140,150,170,.7)";c.beginPath();c.moveTo(cx,cy);c.lineTo(X[0],X[1]);c.stroke();
  c.fillStyle=fg;c.font="13px system-ui,sans-serif";c.fillText("♈︎",X[0]+4,X[1]+4);
  const Z=P([0,0,Rv*0.55]);c.beginPath();c.moveTo(cx,cy);c.lineTo(Z[0],Z[1]);c.stroke();c.fillText("N",Z[0]+4,Z[1]);
  // line of nodes
  const nd=[Math.cos(S.om*D),Math.sin(S.om*D),0],n1=P(nd.map(x=>x*Rv)),n2=P(nd.map(x=>-x*Rv));
  c.strokeStyle="#4fb3ff";c.lineWidth=1.4;c.beginPath();c.moveTo(n1[0],n1[1]);c.lineTo(n2[0],n2[1]);c.stroke();
  // orbit path
  c.strokeStyle="#e08a00";c.lineWidth=2.4;c.beginPath();
  for(let k=0;k<=240;k++){const nu=g.nmin+(g.nmax-g.nmin)*k/240;const q=P(orbPt(g,nu));k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}
  if(g.e<1)c.closePath();c.stroke();
  // earth
  const er=RE*sc;c.beginPath();c.arc(cx,cy,er,0,7);c.fillStyle="rgba(46,120,220,.82)";c.fill();c.strokeStyle="rgba(255,255,255,.6)";c.lineWidth=1;c.stroke();
  // ascending node marker
  const nun=-S.w*D;const okN=g.e<1||(nun>=g.nmin&&nun<=g.nmax);
  if(okN){const q=P(orbPt(g,nun));c.beginPath();c.arc(q[0],q[1],4.5,0,7);c.fillStyle="#4fb3ff";c.fill();c.fillStyle=fg;c.fillText("☊",q[0]+7,q[1]+4)}
  // perigee marker
  const pq=P(orbPt(g,0));c.beginPath();c.arc(pq[0],pq[1],4,0,7);c.fillStyle="#ff6b6b";c.fill();
  // satellite
  const nu=nuNow(g),sp=P(orbPt(g,nu));c.beginPath();c.arc(sp[0],sp[1],6.5,0,7);c.fillStyle="#fff";c.fill();c.strokeStyle="#e08a00";c.lineWidth=2.4;c.stroke();
  c.restore();
  readout(g,nu);
}
function readout(g,nu){
  const T=L(),el=document.getElementById("elRead");if(!el)return;
  const type=g.e===0?T.circ:g.e<1?T.ell:g.e===1?T.par:T.hyp;
  const r=g.p/(1+g.e*Math.cos(nu));
  const fmt=x=>Math.round(x).toLocaleString("en-US");
  const per=g.e<1?(()=>{const m=2*Math.PI*Math.sqrt(g.a**3/MU)/60;return m>=180?(m/60).toFixed(1)+" h":Math.round(m)+" "+T.min})():T.none;
  const en=g.e<1?T.bound:g.e===1?T.zero:T.pos;
  const h=Math.sqrt(MU*g.p);
  const rows=[[T.type,type],["a",g.a===Infinity?T.infa:fmt(g.a)+" km"],[T.rp,fmt(g.rp)+" km"],[T.ra,g.ra?fmt(g.ra)+" km":"∞"],[T.per,per],[T.r,fmt(r)+" km"],["h",fmt(h)+" km²/s"],[T.en,en]];
  el.innerHTML=rows.map(([k,v])=>`<div><span>${k}</span><b dir="ltr">${v}</b></div>`).join("")+(g.rp<RE?`<p class="note" style="grid-column:1/-1;color:#ff8a8a">${T.crash}</p>`:"");
}
function labels(){
  const T=L();
  const set=(id,txt)=>{const n=document.getElementById(id);if(n)n.textContent=txt};
  set("elTitle",T.title);set("elHint",T.hint);set("elNote",T.note);
  set("lbA",S.e<1?T.a:T.rpl);set("lbE",T.e);set("lbI",T.i);set("lbO",T.om);set("lbW",T.w);set("lbN",T.nu);
  const o=(id,v,u)=>{const n=document.getElementById(id);if(n)n.textContent=v+u};
  o("oA",Math.round(S.a)," km");o("oE",S.e.toFixed(2),"");o("oI",Math.round(S.i),"°");o("oO",Math.round(S.om),"°");o("oW",Math.round(S.w),"°");
  const g=geo();o("oN",Math.round(nuNow(g)/D),"°");
  const pr=document.getElementById("elPre");if(pr)pr.querySelectorAll("button").forEach(b=>b.textContent=T[b.dataset.k]);
}
const PRE={pc:{a:7000,e:0,i:0,om:0,w:0,nu:60},pi:{a:6780,e:0.0005,i:51.6,om:40,w:0,nu:100},pm:{a:26562,e:0.74,i:63.4,om:30,w:270,nu:40},pp:{a:7200,e:1,i:30,om:20,w:30,nu:150},ph:{a:7200,e:1.4,i:30,om:20,w:30,nu:200}};
function sync(){
  const q=(id,v)=>{const n=document.getElementById(id);if(n)n.value=v};
  q("sA",S.a);q("sE",S.e);q("sI",S.i);q("sO",S.om);q("sW",S.w);q("sN",S.nu);
}
function build(){
  const area=document.getElementById("spaceRoot");if(!area)return;
  let sec=document.getElementById("elements-lab");
  if(!sec){
    sec=document.createElement("section");sec.className="panel";sec.id="elements-lab";
    sec.innerHTML=`<h2 id="elTitle"></h2><p class="hint" id="elHint"></p>
    <div class="presets" id="elPre">${["pc","pi","pm","pp","ph"].map(k=>`<button type="button" data-k="${k}"></button>`).join("")}</div>
    <div class="sim"><canvas id="elCanvas" aria-label="orbital elements 3D view" style="touch-action:none"></canvas></div>
    <div class="sliders">
     <label><span><b id="lbA"></b> <output id="oA"></output></span><input type="range" id="sA" min="6700" max="42000" step="50"></label>
     <label><span><b id="lbE"></b> <output id="oE"></output></span><input type="range" id="sE" min="0" max="1.6" step="0.01"></label>
     <label><span><b id="lbI"></b> <output id="oI"></output></span><input type="range" id="sI" min="0" max="180" step="1"></label>
     <label><span><b id="lbO"></b> <output id="oO"></output></span><input type="range" id="sO" min="0" max="360" step="1"></label>
     <label><span><b id="lbW"></b> <output id="oW"></output></span><input type="range" id="sW" min="0" max="360" step="1"></label>
     <label><span><b id="lbN"></b> <output id="oN"></output></span><input type="range" id="sN" min="0" max="360" step="1"></label>
    </div>
    <div class="readouts" id="elRead"></div><p class="note" id="elNote"></p>`;
    const ob=document.getElementById("orbits");(ob&&ob.parentNode===area)?ob.after(sec):area.appendChild(sec);
    const cv=document.getElementById("elCanvas");ctx=fitCanvas(cv,W,H);
    [["sA","a"],["sE","e"],["sI","i"],["sO","om"],["sW","w"],["sN","nu"]].forEach(([id,k])=>document.getElementById(id).addEventListener("input",e=>{S[k]=+e.target.value;labels();draw()}));
    sec.querySelectorAll("#elPre button").forEach(b=>b.addEventListener("click",()=>{Object.assign(S,PRE[b.dataset.k]);sync();labels();draw()}));
    let dr=null;
    cv.addEventListener("pointerdown",e=>{dr=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)});
    cv.addEventListener("pointermove",e=>{if(!dr)return;S.az+=(e.clientX-dr[0])*0.5;S.el=Math.max(-80,Math.min(80,S.el+(e.clientY-dr[1])*0.4));dr=[e.clientX,e.clientY];draw()});
    cv.addEventListener("pointerup",()=>{dr=null});
    sync();
  }
  labels();draw();
}
/* ---------- lessons ---------- */
const LESS=[
{en:{title:"The six orbital elements",tag:"h, e, i, Ω, ω, θ",
 body:"Six numbers fully describe an orbit and the satellite's place on it; know them and you can predict every future position. Three set the geometry: the size a (semi-major axis, or the specific angular momentum h in Curtis), the shape e (eccentricity), and the tilt i (inclination against the equator). Two orient the orbit in space: Ω (right ascension of the ascending node) turns the plane around Earth's axis, and ω (argument of perigee) rotates the ellipse inside its plane. The last, the true anomaly θ (ν in the lab), is the satellite's position right now, and it is the only one that changes with time. Curtis derives all six from the position and velocity, the state vector, in Ch.4, §4.4.",
 cap:"Try it in the Orbital elements lab above: move each slider and see what turns."},
 ar:{title:"العناصر المدارية الستة",tag:"h, e, i, Ω, ω, θ",
 body:"ستة أرقام تصف المدار ومكان القمر عليه وصفًا كاملًا؛ ومن يعرفها يستطيع التنبؤ بكل موضع قادم. ثلاثة منها تحدد الهندسة: الحجم a (نصف المحور الأكبر، أو الزخم الزاوي النوعي h عند كيرتس)، والشكل e (اللامركزية)، والميل i (ميل مستوى المدار عن خط الاستواء). ورقمان يوجّهان المدار في الفضاء: Ω (المطلع المستقيم للعقدة الصاعدة الصاعدة) يدير المستوى حول محور الأرض، وω (وسيطة الحضيض) تدير القطع الناقص داخل مستواه. والأخير، الشذوذ الحقيقي θ (وهو ν في المختبر)، هو موضع القمر الآن، وهو الوحيد الذي يتغير مع الزمن. ويستنتج كيرتس الأرقام الستة من الموضع والسرعة، أي متجه الحالة، في الفصل 4، القسم 4.4.",
 cap:"جرّبها في مختبر العناصر المدارية أعلاه: حرّك كل منزلق وانظر ما الذي يدور."}},
{en:{title:"Eccentricity: how stretched an orbit is",tag:"e = (ra − rp) / (ra + rp)",
 body:"Eccentricity e is a single number that says how stretched an orbit is, from a perfect circle (e = 0) to an ever longer ellipse. It comes straight from the two extreme radii: <bdi dir='ltr'>e = (ra − rp) / (ra + rp)</bdi>, where rp is the perigee radius and ra the apogee radius, both measured from Earth's centre. Invert the idea and you get <bdi dir='ltr'>rp = a (1 − e)</bdi> and <bdi dir='ltr'>ra = a (1 + e)</bdi> from the semi-major axis a. Example: a GEO transfer orbit with rp = 6,578 km and ra = 42,164 km has <bdi dir='ltr'>e = 35,586 / 48,742 ≈ 0.73</bdi>, a very stretched ellipse. Once you have e, the orbit equation <bdi dir='ltr'>r = (h² / μ) / (1 + e cos θ)</bdi> (Curtis, Ch.2, §2.4) gives the distance at any angle, and §2.7 collects the ellipse formulas.",
 cap:"Small e: nearly a circle. e close to 1: a long thin ellipse."},
 ar:{title:"اللامركزية: مدى استطالة المدار",tag:"e = (ra − rp) / (ra + rp)",
 body:"اللامركزية e رقم واحد يخبرك مدى استطالة المدار، من دائرة كاملة (e = 0) إلى قطع ناقص يطول ويطول. وهي تأتي مباشرة من نصفَي القطر الطرفيين: <bdi dir='ltr'>e = (ra − rp) / (ra + rp)</bdi>، حيث rp نصف قطر الحضيض وra نصف قطر الأوج، وكلاهما مقيس من مركز الأرض. واعكس الفكرة فتحصل من نصف المحور الأكبر a على <bdi dir='ltr'>rp = a (1 − e)</bdi> و<bdi dir='ltr'>ra = a (1 + e)</bdi>. مثال: مدار انتقال إلى المدار الثابت نصف قطر حضيضه 6,578 كم وأوجه 42,164 كم، فتكون <bdi dir='ltr'>e = 35,586 / 48,742 ≈ 0.73</bdi>، أي قطع ناقص شديد الاستطالة. وبعد أن تعرف e تعطيك معادلة المدار <bdi dir='ltr'>r = (h² / μ) / (1 + e cos θ)</bdi> (كيرتس، الفصل 2، القسم 2.4) البعد عند أي زاوية، والقسم 2.7 يجمع معادلات القطع الناقص.",
 cap:"e صغيرة: شبه دائرة. e قريبة من 1: قطع ناقص طويل ورفيع."}},
{en:{title:"The four types of orbit by eccentricity",tag:"circular, elliptical, parabolic, hyperbolic",
 body:"The value of e sorts every orbit into one of four families. e = 0: a circle, with constant radius and speed (Curtis §2.6). 0 < e < 1: an ellipse, a closed path that repeats forever (§2.7). e = 1: a parabola, an open path at exactly escape speed, with zero total energy (§2.8). e > 1: a hyperbola, an open path with positive energy, so the spacecraft leaves with speed to spare (§2.9). Energy decides who comes back: the specific energy <bdi dir='ltr'>ε = v²/2 − μ/r</bdi> is negative for circles and ellipses and equals <bdi dir='ltr'>−μ/2a</bdi> (§2.5, the energy law), and only those two families return. At Earth's surface, escape speed is about 11.2 km/s.",
 cap:"Use the presets in the lab: Circular, Parabola and Hyperbola."},
 ar:{title:"أنواع المدار الأربعة حسب اللامركزية",tag:"دائري، قطع ناقص، قطع مكافئ، قطع زائد",
 body:"قيمة e تصنّف كل مدار في واحدة من أربع عائلات. e = 0: دائرة، نصف قطر وسرعة ثابتان (كيرتس، القسم 2.6). 0 < e < 1: قطع ناقص، مسار مغلق يتكرر إلى الأبد (القسم 2.7). e = 1: قطع مكافئ، مسار مفتوح بسرعة الإفلات تمامًا وطاقته الكلية صفر (القسم 2.8). e > 1: قطع زائد، مسار مفتوح طاقته موجبة، فتغادر المركبة وبها سرعة فائضة (القسم 2.9). والطاقة هي الحَكم في من يعود: الطاقة النوعية <bdi dir='ltr'>ε = v²/2 − μ/r</bdi> سالبة في الدائرة والقطع الناقص وتساوي <bdi dir='ltr'>−μ/2a</bdi> (القسم 2.5، قانون الطاقة)، ووحدهما يعودان. وعند سطح الأرض تبلغ سرعة الإفلات نحو 11.2 كم/ث.",
 cap:"استخدم الأزرار الجاهزة في المختبر: دائري، قطع مكافئ، قطع زائد."}}
];
const SRC={
"The six orbital elements":[["Curtis, "+CTI+" (4th ed.), Ch.4, §4.4 Orbital elements and the state vector",CURTIS]],
"Eccentricity: how stretched an orbit is":[["Curtis, "+CTI+" (4th ed.), Ch.2, §2.4 Angular momentum and the orbit formulas",CURTIS],["Curtis, Ch.2, §2.7 Elliptical orbits (0 < e < 1)",CURTIS]],
"The four types of orbit by eccentricity":[["Curtis, "+CTI+" (4th ed.), Ch.2, §2.5 The energy law, §2.6 Circular orbits, §2.7 Elliptical orbits, §2.8 Parabolic trajectories, §2.9 Hyperbolic trajectories",CURTIS]]
};
const SRC_AR={
"The six orbital elements":"كيرتس، «ميكانيكا المدارات لطلاب الهندسة» (الطبعة الرابعة)، الفصل 4، القسم 4.4",
"Eccentricity: how stretched an orbit is":"كيرتس، الفصل 2، القسمان 2.4 و2.7",
"The four types of orbit by eccentricity":"كيرتس، الفصل 2، الأقسام 2.5 إلى 2.9"};
const QZ=[
{l:"i",en:{q:"Which orbital element tilts the orbit plane against the equator?",o:["Eccentricity e","Argument of perigee ω","Inclination i","True anomaly θ"]},ar:{q:"أي عنصر مداري يُميل مستوى المدار عن خط الاستواء؟",o:["اللامركزية e","وسيطة الحضيض ω","الميل i","الشذوذ الحقيقي θ"]},a:2},
{l:"i",en:{q:"For an ideal two-body orbit, which element changes with time?",o:["Inclination i","True anomaly θ","Eccentricity e","RAAN Ω"]},ar:{q:"في مدار مثالي لجسمين، أي عنصر يتغير مع الزمن؟",o:["الميل i","الشذوذ الحقيقي θ","اللامركزية e","العقدة Ω"]},a:1},
{l:"i",en:{q:"An orbit with e = 1 is called…",o:["Circular","Elliptical","Hyperbolic","Parabolic"]},ar:{q:"يسمى المدار الذي فيه e = 1…",o:["دائريًا","قطعًا ناقصًا","قطعًا زائدًا","قطعًا مكافئًا"]},a:3},
{l:"a",en:{q:"A spacecraft has positive specific energy. Its path is…",o:["A circle","An ellipse","A hyperbola","Impossible to know"]},ar:{q:"مركبة طاقتها النوعية موجبة. مسارها…",o:["دائرة","قطع ناقص","قطع زائد","لا يمكن معرفته"]},a:2},
{l:"a",en:{q:"Perigee radius 7,000 km and apogee radius 21,000 km. What is e?",o:["0.25","0.5","0.75","3"]},ar:{q:"نصف قطر الحضيض 7,000 كم ونصف قطر الأوج 21,000 كم. كم تساوي e؟",o:["0.25","0.5","0.75","3"]},a:1},
{l:"a",en:{q:"The argument of perigee ω is measured…",o:["From the vernal equinox, in the equator","From the ascending node to perigee, in the orbit plane","From perigee to the satellite","From the pole to the orbit normal"]},ar:{q:"تُقاس وسيطة الحضيض ω…",o:["من الاعتدال الربيعي في مستوى الاستواء","من العقدة الصاعدة إلى الحضيض في مستوى المدار","من الحضيض إلى القمر","من القطب إلى عمودي المدار"]},a:1}
];
function install(){
  LESS.forEach(x=>{CONCEPTS.push(x);const k=x.en.title;LESSON_SOURCES[k]=SRC[k];if(typeof LESSON_BOOKS!=="undefined")LESSON_BOOKS[k]=["curtis"]});
  QZ.forEach(q=>QUIZ.space.push(q));
  window.EXT_RENDER.push(build);
}
install();
/* Arabic source labels: swap link text when the page is Arabic */
const _acc=window.accHTML;
window.accHTML=function(items,o){let h=_acc(items,o);if(typeof LANG!=="undefined"&&LANG==="ar"){Object.keys(SRC).forEach(k=>{SRC[k].forEach((s,i)=>{if(i===0)h=h.split(">"+s[0]+"<").join(">"+SRC_AR[k]+"<")});});}return h};
if(typeof renderSpace==="function"){try{renderSpace()}catch(e){}}
build();
})();
