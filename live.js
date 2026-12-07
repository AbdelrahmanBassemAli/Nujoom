/* Live satellites: ISS and UAE satellites from CelesTrak orbit elements (TLE), propagated in the browser.
   Two-body orbit with J2 drift: good to a few km near the TLE date, plenty for a map. Cached on the device; falls back to saved elements offline. */
(function(){
"use strict";
var D=document,RE=6378.137,MU=398600.4418,J2=1.08262668e-3,TWO=Math.PI*2,DEG=Math.PI/180;
var HOME={lat:25.2048,lon:55.2708}; /* Dubai */
var SATS=[
 {id:25544,k:"iss",en:"ISS",ar:"محطة الفضاء الدولية",c:"#ffd479",
  fe:"The International Space Station, a lab where astronauts live. Emirati astronauts have flown there.",fa:"محطة الفضاء الدولية، معمل يعيش فيه رواد الفضاء. وقد سافر إليها رواد إماراتيون."},
 {id:62626,k:"mbz",en:"MBZ-SAT",ar:"إم بي زد سات",c:"#5ef0b8",
  fe:"The UAE's most advanced Earth-imaging satellite, launched in 2025.",fa:"أحدث أقمار الإمارات لتصوير الأرض، أُطلق عام 2025."},
 {id:43676,k:"khl",en:"KhalifaSat",ar:"خليفة سات",c:"#56e4ff",
  fe:"The first satellite built fully by Emirati engineers. It photographs Earth from space.",fa:"أول قمر صناعي بناه مهندسون إماراتيون بالكامل. يصوّر الأرض من الفضاء."},
 {id:39419,k:"db2",en:"DubaiSat-2",ar:"دبي سات 2",c:"#ff9d5c",
  fe:"A Dubai Earth-observation satellite that has been orbiting since 2013.",fa:"قمر دبي لرصد الأرض، يدور حول الأرض منذ عام 2013."}
];
/* saved elements (CelesTrak, 7 Dec 2026): used until live data arrives or when offline */
var SAVED={
 25544:["1 25544U 98067A   26340.93944252  .00008972  00000+0  16631-3 0  9998","2 25544  51.6298 165.1374 0007394 102.8447 257.3368 15.49758380598533"],
 62626:["1 62626U 25009T   26341.15976652  .00001697  00000+0  87358-4 0  9992","2 62626  97.3834  55.3480 0007026  96.6866 263.5168 15.17739728104926"],
 43676:["1 43676U 18084F   26341.19007767  .00000896  00000+0  73693-4 0  9994","2 43676  98.0798 170.6515 0003650 328.6761  31.4245 15.01826329441736"],
 39419:["1 39419U 13066D   26341.21062736  .00003320  00000+0  20091-3 0  9997","2 39419  97.4722 327.1186 0011636 148.5176 211.6753 15.11257654712514"]
};
function ar(){try{return localStorage.getItem("lab-lang")==="ar"}catch(e){return false}}
function kid(){try{return localStorage.getItem("nj-aud")==="kid"}catch(e){return false}}
function T(e,a){return ar()?a:e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* ---------- orbit maths ---------- */
function parseTLE(l1,l2){
 var yy=+l1.substr(18,2),day=+l1.substr(20,12),yr=yy<57?2000+yy:1900+yy;
 var ep=Date.UTC(yr,0,1)+(day-1)*864e5;
 var inc=+l2.substr(8,8)*DEG,raan=+l2.substr(17,8)*DEG,e=+("0."+l2.substr(26,7).trim()),argp=+l2.substr(34,8)*DEG,M0=+l2.substr(43,8)*DEG,rev=+l2.substr(52,11);
 var n=rev*TWO/86400,a=Math.pow(MU/(n*n),1/3);
 return{ep:ep,inc:inc,raan:raan,e:e,argp:argp,M0:M0,n:n,a:a,rev:rev};
}
function gmst(ms){
 var jd=ms/864e5+2440587.5,T0=(jd-2451545)/36525;
 var g=280.46061837+360.98564736629*(jd-2451545)+0.000387933*T0*T0;
 return((g%360)+360)%360*DEG;
}
function propagate(s,ms){
 var dt=(ms-s.ep)/1000,p=s.a*(1-s.e*s.e),f=Math.pow(RE/p,2),ci=Math.cos(s.inc);
 var raan=s.raan-1.5*J2*f*s.n*ci*dt,argp=s.argp+0.75*J2*f*s.n*(5*ci*ci-1)*dt;
 var M=((s.M0+s.n*dt)%TWO+TWO)%TWO,E=M;
 for(var i=0;i<8;i++)E=E-(E-s.e*Math.sin(E)-M)/(1-s.e*Math.cos(E));
 var nu=2*Math.atan2(Math.sqrt(1+s.e)*Math.sin(E/2),Math.sqrt(1-s.e)*Math.cos(E/2)),r=s.a*(1-s.e*Math.cos(E)),u=argp+nu;
 var cr=Math.cos(raan),sr=Math.sin(raan),cu=Math.cos(u),su=Math.sin(u),si=Math.sin(s.inc);
 var x=r*(cr*cu-sr*su*ci),y=r*(sr*cu+cr*su*ci),z=r*(su*si);
 var g=gmst(ms),cg=Math.cos(g),sg=Math.sin(g),X=x*cg+y*sg,Y=-x*sg+y*cg;
 var lon=Math.atan2(Y,X),rho=Math.sqrt(X*X+Y*Y),lat=Math.atan2(z,rho),e2=0.00669437999;
 for(var j=0;j<4;j++){var sl=Math.sin(lat),N=RE/Math.sqrt(1-e2*sl*sl);lat=Math.atan2(z+N*e2*sl,rho)}
 var sl2=Math.sin(lat),N2=RE/Math.sqrt(1-e2*sl2*sl2),alt=rho/Math.cos(lat)-N2;
 var vmag=Math.sqrt(MU*(2/r-1/s.a));
 return{lat:lat/DEG,lon:lon/DEG,alt:alt,v:vmag,ecef:[X,Y,z]};
}
function elevation(pos,obs){ /* elevation (deg) of satellite from observer */
 var la=obs.lat*DEG,lo=obs.lon*DEG,e2=0.00669437999,N=RE/Math.sqrt(1-e2*Math.sin(la)*Math.sin(la));
 var ox=N*Math.cos(la)*Math.cos(lo),oy=N*Math.cos(la)*Math.sin(lo),oz=N*(1-e2)*Math.sin(la);
 var dx=pos.ecef[0]-ox,dy=pos.ecef[1]-oy,dz=pos.ecef[2]-oz,d=Math.sqrt(dx*dx+dy*dy+dz*dz);
 var ux=Math.cos(la)*Math.cos(lo),uy=Math.cos(la)*Math.sin(lo),uz=Math.sin(la);
 return Math.asin((dx*ux+dy*uy+dz*uz)/d)/DEG;
}
function distKm(a,b){var p=Math.PI/180,x=Math.sin((b.lat-a.lat)*p/2),y=Math.sin((b.lon-a.lon)*p/2),h=x*x+Math.cos(a.lat*p)*Math.cos(b.lat*p)*y*y;return 2*RE*Math.asin(Math.sqrt(h))}
function nextPass(s,from){ /* next time above 10 degrees at Dubai within 36 h; returns {start,end,max} */
 var step=30000,t=from,inPass=false,st=0,mx=0,end=from+36*3600e3;
 for(;t<end;t+=step){var el=elevation(propagate(s,t),HOME);
  if(el>=10){if(!inPass){inPass=true;st=t;mx=el}else if(el>mx)mx=el}
  else if(inPass)return{start:st,end:t,max:mx}}
 return inPass?{start:st,end:t,max:mx}:null;
}

/* ---------- data ---------- */
var elems={},meta={src:"saved",when:0};
function loadCache(){
 var c=null;try{c=JSON.parse(localStorage.getItem("nj-tle")||"null")}catch(e){}
 SATS.forEach(function(S){var t=(c&&c.t&&c.t[S.id])||SAVED[S.id];try{elems[S.id]=parseTLE(t[0],t[1])}catch(e){elems[S.id]=parseTLE(SAVED[S.id][0],SAVED[S.id][1])}});
 if(c&&c.when){meta.when=c.when;meta.src="cache"}
 return c;
}
function fetchLive(){
 var got={},left=SATS.length;
 SATS.forEach(function(S){
  var ctl=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},8000);
  fetch("https://celestrak.org/NORAD/elements/gp.php?CATNR="+S.id+"&FORMAT=TLE",ctl?{signal:ctl.signal}:{}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(tx){
   var L=tx.split(/\r?\n/).map(function(x){return x.trimEnd?x.trimEnd():x}).filter(Boolean),i=L.findIndex(function(x){return x.charAt(0)==="1"&&x.length>60});
   if(i<0||!L[i+1])throw 0;var p=parseTLE(L[i],L[i+1]);elems[S.id]=p;got[S.id]=[L[i],L[i+1]];
  }).catch(function(){}).then(function(){clearTimeout(tm);if(--left===0)done()});
 });
 function done(){
  var n=Object.keys(got).length;if(!n){meta.fail=true;render();return}
  var old=null;try{old=JSON.parse(localStorage.getItem("nj-tle")||"null")}catch(e){}
  var t=Object.assign({},old&&old.t||{},got);meta.when=Date.now();meta.src="live";meta.fail=false;
  try{localStorage.setItem("nj-tle",JSON.stringify({when:meta.when,t:t}))}catch(e){}
  render();
 }
}
function startData(){
 var c=loadCache();
 if(!c||Date.now()-c.when>6*3600e3)fetchLive();
}

/* ---------- coarse world outline (schematic) ---------- */
var LAND=[
 [[71,-156],[70,-141],[69,-125],[68,-110],[73,-95],[63,-92],[59,-94],[52,-80],[58,-78],[62,-72],[60,-64],[53,-56],[47,-53],[45,-61],[43,-66],[41,-70],[35,-76],[31,-81],[25,-80],[26,-82],[30,-86],[29,-90],[29,-95],[26,-97],[22,-98],[19,-96],[21,-87],[16,-88],[15,-83],[10,-83],[9,-79],[8,-77],[12,-71],[10,-62],[6,-52],[0,-50],[-5,-35],[-13,-39],[-23,-42],[-29,-49],[-35,-57],[-41,-62],[-46,-67],[-52,-69],[-55,-67],[-53,-74],[-46,-75],[-37,-73],[-30,-71],[-18,-70],[-14,-76],[-5,-81],[1,-80],[8,-78],[8,-83],[13,-88],[16,-95],[18,-103],[23,-106],[31,-113],[24,-110],[32,-117],[38,-123],[46,-124],[49,-125],[55,-132],[59,-139],[60,-148],[58,-157],[55,-163],[60,-165],[66,-163],[71,-156]],
 [[36,-9],[43,-9],[43,-2],[48,-5],[51,2],[54,8],[57,10],[55,14],[59,18],[65,25],[66,17],[70,20],[71,28],[69,33],[67,41],[66,34],[60,30],[56,22],[54,19],[50,24],[45,30],[41,29],[39,26],[36,23],[38,16],[41,12],[44,9],[43,3],[39,0],[36,-5],[36,-9]],
 [[35,-6],[37,10],[33,12],[31,20],[32,29],[31,32],[22,37],[12,43],[11,51],[2,45],[-4,39],[-11,41],[-17,39],[-26,33],[-34,26],[-34,18],[-23,14],[-12,13],[-5,12],[4,9],[5,-3],[7,-12],[15,-17],[21,-17],[28,-12],[35,-6]],
 [[36,27],[41,29],[45,37],[40,45],[39,54],[37,57],[25,57],[26,50],[30,48],[24,38],[13,43],[12,45],[17,55],[22,59],[25,57],[27,56],[25,62],[22,70],[8,77],[16,81],[22,89],[16,95],[10,98],[1,104],[8,105],[14,109],[21,108],[30,122],[38,121],[40,129],[43,132],[53,141],[59,151],[62,165],[66,176],[69,170],[72,130],[76,110],[73,80],[68,68],[70,55],[67,41],[65,25],[36,27]],
 [[-11,142],[-16,146],[-25,153],[-37,150],[-39,146],[-35,138],[-32,134],[-32,116],[-22,114],[-14,127],[-12,136],[-11,142]],
 [[60,-44],[70,-52],[76,-70],[83,-40],[80,-20],[70,-22],[62,-42],[60,-44]]
];
function lx(lon,w){return(lon+180)/360*w}
function ly(lat,h){return(90-lat)/180*h}

/* ---------- UI ---------- */
var panels=[],sel="iss",timer=0,pass={};
function sat(k){return SATS.filter(function(s){return s.k===k})[0]||SATS[0]}
function fmtTime(ms){return new Date(ms).toLocaleTimeString(ar()?"ar-AE":"en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Dubai"})}
function fmtDay(ms){var d=new Date(ms),n=new Date(),a=d.toLocaleDateString("en-CA",{timeZone:"Asia/Dubai"}),b=n.toLocaleDateString("en-CA",{timeZone:"Asia/Dubai"});return a===b?T("today","اليوم"):T("tomorrow","غدًا")}
function html(){
 var kd=kid(),s=sat(sel);
 var chips=SATS.map(function(x){return '<button type="button" class="ls-chip'+(x.k===sel?' on':'')+'" data-sat="'+x.k+'" style="--c:'+x.c+'" aria-pressed="'+(x.k===sel)+'">'+esc(ar()?x.ar:x.en)+'</button>'}).join("");
 return '<div class="ls-h"><h2>🛰️ '+esc(kd?T("Where are the satellites now?","أين الأقمار الصناعية الآن؟"):T("Live satellites over the UAE","أقمار صناعية مباشرة فوق الإمارات"))+'</h2><span class="ls-badge" data-st></span></div>'+
 '<p class="hint ls-p">'+esc(kd?T("These satellites are flying right now. Tap one to see how fast it goes.","هذه الأقمار تطير الآن. اضغط على قمر لتعرف سرعته."):T("Real orbit data from CelesTrak, calculated in your browser. The map updates every second.","بيانات مدارات حقيقية من CelesTrak تُحسب في متصفحك. تتحدث الخريطة كل ثانية."))+'</p>'+
 '<div class="ls-chips" role="group">'+chips+'</div>'+
 '<div class="ls-map"><canvas width="960" height="480" role="img" aria-label="'+esc(T("World map with satellite positions","خريطة العالم بمواقع الأقمار"))+'"></canvas></div>'+
 '<div class="ls-info" data-info></div>'+
 '<p class="hint ls-note" data-note></p>';
}
function draw(p){
 var cv=p.querySelector("canvas");if(!cv)return;var g=cv.getContext("2d"),w=cv.width,h=cv.height,now=Date.now();
 var dark=true;g.clearRect(0,0,w,h);g.fillStyle="#08133a";g.fillRect(0,0,w,h);
 g.strokeStyle="rgba(86,228,255,.12)";g.lineWidth=1;
 for(var a=-150;a<=180;a+=30){g.beginPath();g.moveTo(lx(a,w),0);g.lineTo(lx(a,w),h);g.stroke()}
 for(var b=-60;b<=90;b+=30){g.beginPath();g.moveTo(0,ly(b,h));g.lineTo(w,ly(b,h));g.stroke()}
 g.fillStyle="rgba(94,200,150,.28)";g.strokeStyle="rgba(140,230,190,.55)";
 LAND.forEach(function(poly){g.beginPath();poly.forEach(function(q,i){var x=lx(q[1],w),y=ly(q[0],h);i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.fill();g.stroke()});
 /* Dubai marker */
 var hx=lx(HOME.lon,w),hy=ly(HOME.lat,h);g.fillStyle="#ff5d6c";g.beginPath();g.arc(hx,hy,6,0,TWO);g.fill();g.strokeStyle="#fff";g.lineWidth=2;g.stroke();
 g.font="bold 20px system-ui,sans-serif";g.fillStyle="#fff";g.textAlign=ar()?"right":"left";g.fillText(T("UAE","الإمارات"),hx+(ar()?-12:12),hy+22);
 /* selected ground track: past 10 min, next 90 min */
 var S=sat(sel),el=elems[S.id];
 if(el){g.strokeStyle=S.c;g.lineWidth=2;g.setLineDash([6,6]);g.beginPath();var pl=null;
  for(var t=-10*60e3;t<=95*60e3;t+=30e3){var q=propagate(el,now+t),x=lx(q.lon,w),y=ly(q.lat,h);if(pl===null||Math.abs(q.lon-pl)>180)g.moveTo(x,y);else g.lineTo(x,y);pl=q.lon}
  g.stroke();g.setLineDash([])}
 SATS.forEach(function(X){var e=elems[X.id];if(!e)return;var q=propagate(e,now),x=lx(q.lon,w),y=ly(q.lat,h),on=X.k===sel;
  g.fillStyle=X.c;g.globalAlpha=on?.25:.18;g.beginPath();g.arc(x,y,on?22:15,0,TWO);g.fill();g.globalAlpha=1;
  g.beginPath();g.arc(x,y,on?8:6,0,TWO);g.fill();g.strokeStyle="#fff";g.lineWidth=2;g.stroke();
  g.font=(on?"bold 20px":"16px")+" system-ui,sans-serif";g.fillStyle="#fff";g.textAlign="center";var lb=ar()?X.ar:X.en,tw=g.measureText(lb).width/2+6;g.fillText(lb,Math.min(w-tw,Math.max(tw,x)),y-16)});
}
function info(p){
 var S=sat(sel),el=elems[S.id],now=Date.now(),q=propagate(el,now),kd=kid(),box=p.querySelector("[data-info]");
 var d=distKm(HOME,q),ev=elevation(q,HOME),over=ev>0;
 var key=sel+":"+Math.floor(now/600e3);if(!pass[key]){pass={};pass[key]=nextPass(el,now)}
 var ps=pass[key],period=TWO/el.n/60;
 var ns=function(v,dp){return(+v).toFixed(dp==null?0:dp)};
 var lat=ns(Math.abs(q.lat),1)+"°"+(q.lat>=0?"N":"S"),lon=ns(Math.abs(q.lon),1)+"°"+(q.lon>=0?"E":"W"),KM=T("km","كم");
 var passTxt=ps?(fmtDay(ps.start)+" "+fmtTime(ps.start)+" "+T("to","إلى")+" "+fmtTime(ps.end)+" · "+T("peak","الذروة")+" "+ns(ps.max)+"°"):T("none in the next 36 hours","لا يوجد خلال 36 ساعة القادمة");
 var rows;
 if(kd){
  rows=[["🚀",T("Speed","السرعة"),ns(q.v*3600).replace(/\B(?=(\d{3})+(?!\d))/g,",")+" "+T("km per hour","كم في الساعة")],
   ["🌍",T("Laps around Earth each day","لفات حول الأرض كل يوم"),ns(el.rev,1)],
   ["📍",T("Distance from the UAE","البعد عن الإمارات"),ns(d).replace(/\B(?=(\d{3})+(?!\d))/g,",")+" "+KM],
   ["👀",T("Next time over the UAE","المرور القادم فوق الإمارات"),ps?fmtDay(ps.start)+" "+fmtTime(ps.start):T("not soon","ليس قريبًا")]];
 }else{
  rows=[["📍",T("Position","الموقع"),'<bdi dir="ltr">'+lat+", "+lon+"</bdi>"],
   ["⬆️",T("Altitude","الارتفاع"),'<bdi dir="ltr">'+ns(q.alt)+" "+KM+"</bdi>"],
   ["🚀",T("Speed","السرعة"),'<bdi dir="ltr">'+ns(q.v,2)+" "+KM+"/"+T("s","ث")+"</bdi>"],
   ["⏱️",T("Orbit time","زمن المدار"),'<bdi dir="ltr">'+ns(period,1)+" "+T("min","دقيقة")+"</bdi>"],
   ["📐",T("Orbit tilt","ميل المدار"),'<bdi dir="ltr">'+ns(el.inc/DEG,1)+"°</bdi>"],
   ["📏",T("Distance from Dubai","البعد عن دبي"),'<bdi dir="ltr">'+ns(d).replace(/\B(?=(\d{3})+(?!\d))/g,",")+" "+KM+"</bdi>"],
   ["👀",T("Next pass over Dubai (above 10°)","المرور القادم فوق دبي (فوق 10°)"),passTxt]];
 }
 box.innerHTML='<div class="ls-fact"><i class="ls-dot" style="background:'+S.c+'"></i>'+esc(ar()?S.fa:S.fe)+(over?' <strong>'+esc(T("It is above the UAE horizon right now.","هو فوق أفق الإمارات الآن."))+'</strong>':'')+'</div><ul class="ls-rows">'+rows.map(function(r){return '<li><i aria-hidden="true">'+r[0]+'</i><span>'+r[1]+'</span><b>'+r[2]+'</b></li>'}).join("")+'</ul>';
 var st=p.querySelector("[data-st]"),nt=p.querySelector("[data-note]");
 var age=meta.when?Math.round((now-meta.when)/3600e3):null;
 if(st){st.className="ls-badge "+(meta.src==="live"?"live":"off");st.textContent=meta.src==="live"?T("LIVE","مباشر"):(meta.fail?T("OFFLINE","دون اتصال"):T("SAVED","محفوظ"))}
 if(nt){var ep=new Date(el.ep).toLocaleDateString(ar()?"ar-AE":"en-GB",{day:"numeric",month:"short",year:"numeric"});
  nt.textContent=T("Source: CelesTrak orbit elements (epoch "+ep+"). Positions are calculated, accurate to about 20 kilometres. ","المصدر: عناصر مدارية من CelesTrak (التاريخ "+ep+"). المواقع محسوبة بدقة تقارب 20 كيلومترًا. ")+(meta.src==="live"?"":T("Showing saved elements; will refresh when online.","تُعرض عناصر محفوظة وستتحدّث عند الاتصال."))}
}
function tick(){panels=panels.filter(function(p){return D.body.contains(p)});
 if(!panels.length){clearInterval(timer);timer=0;return}
 var n=Date.now(),vis=panels.filter(function(p){return p.offsetParent!==null});vis.forEach(function(p){draw(p);if(!p._i||n-p._i>1000){info(p);p._i=n}})}
function render(){panels.forEach(function(p){p.innerHTML=html();p._i=0});tick()}
function mountIn(host,id,after){
 if(!host||D.getElementById(id))return;
 var p=D.createElement("section");p.id=id;p.className="panel live-sat";p.innerHTML=html();
 if(after)after.insertAdjacentElement("afterend",p);else host.appendChild(p);
 panels.push(p);
 p.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-sat]");if(b){sel=b.dataset.sat;render()}});
 if(!timer)timer=setInterval(tick,1000);tick();
}
function mountAll(){
 var hr=D.getElementById("homeRoot");
 if(hr&&hr.querySelector(".hero")){var anchor=D.getElementById("pathsHome")||D.getElementById("funHome")||hr.querySelector(".hero");mountIn(hr,"liveSatHome",anchor)}
 var sp=D.getElementById("spaceRoot");if(sp&&sp.children.length&&!kid())mountIn(sp,"liveSatSpace",null);
}
startData();
(window.EXT_RENDER=window.EXT_RENDER||[]).push(function(){setTimeout(mountAll,60)});
D.addEventListener("DOMContentLoaded",function(){setTimeout(mountAll,200)});
var hr0=D.getElementById("homeRoot");if(hr0)new MutationObserver(function(){if(hr0.querySelector(".hero")&&!D.getElementById("liveSatHome"))setTimeout(mountAll,60)}).observe(hr0,{childList:true});
var _st="";function stKey(){return(ar()?"a":"e")+(kid()?"k":"d")}
function chk(){var k=stKey();if(k!==_st){_st=k;render()}}_st=stKey();
new MutationObserver(function(){setTimeout(chk,50)}).observe(D.documentElement,{attributes:true,attributeFilter:["lang","dir"]});
D.addEventListener("click",function(){setTimeout(chk,80)});
window.addEventListener("hashchange",function(){setTimeout(mountAll,120)});
window.njSat={parseTLE:parseTLE,propagate:propagate,elevation:elevation,elems:function(){return elems}};
})();
