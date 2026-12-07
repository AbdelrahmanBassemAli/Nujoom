"use strict";
/* Track completion certificates: per-track panel, client-side PDF download.
   No dependencies; the PDF is built byte-by-byte so it works offline.
   PDF text uses the standard Helvetica fonts. Names with non-Latin letters (Arabic) are drawn on a canvas and embedded as a JPEG image. */
(function(){

/* ---------- PDF builder (also runnable in node for tests) ---------- */
const TRACKS={
  robotics:{en:"Robotics",lessons:0},
  space:{en:"Orbits & Space",lessons:0},
  ai:{en:"AI in Python",lessons:0},
  cubesat:{en:"CubeSat Design",lessons:0},
  rover:{en:"Planetary Rovers",lessons:0},
  rsense:{en:"Remote Sensing",lessons:0},
  astro:{en:"Astronomy",lessons:0},
  speng:{en:"Space Engineering",lessons:0},
  uae:{en:"Space in the UAE",lessons:0},
  mphys:{en:"Space Math & Physics",lessons:0},
  wx:{en:"Space Weather & Radiation",lessons:0},
  sdata:{en:"Space Data with Python",lessons:0},
  gnav:{en:"Navigation & GNSS",lessons:0},

  kphys:{en:"Number & Force Lab",lessons:0}
};

const TRACK_AR={robotics:"الروبوتات",space:"المدارات والفضاء",ai:"الذكاء الاصطناعي ببايثون",cubesat:"تصميم الكيوبسات",rover:"المركبات الجوالة",rsense:"الاستشعار عن بعد",astro:"علم الفلك",speng:"هندسة الفضاء",uae:"الفضاء في الإمارات",mphys:"رياضيات وفيزياء الفضاء",wx:"طقس الفضاء والإشعاع",sdata:"بيانات الفضاء ببايثون",gnav:"الملاحة وGNSS",kphys:"معمل الأرقام والقوى"};
/* the founder's handwritten signature, cleaned to dark ink on the page tint (JPEG, 465x370) */
const SIG_B64="";
function sigImg(){const bin=atob(SIG_B64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return{w:465,h:370,jpeg:u}}

function pdfEsc(s){return s.replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)")}
function winAnsi(s){ /* keep only WinAnsi-safe printable Latin */
  return s.replace(/[–—]/g,"-").replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[^\x20-\x7E\xA0-\xFF]/g,"?");
}

function buildCertPDF(o){
  const W=842,H=595; /* A4 landscape */
  const IM=o.imgs||{};           /* canvas-shaped text lines (Arabic) and the signature photo */
  const imKeys=Object.keys(IM);
  const name=IM.name?"":winAnsi(o.name),track=winAnsi(o.track),date=winAnsi(o.date);
  const lessons=o.lessons;
  let c="";
  const T=s=>{c+=s+"\n"};
  const K=0.5523;
  const circle=(x,y,r,op)=>{ /* 4-bezier circle */
    T(`${(x+r).toFixed(1)} ${y.toFixed(1)} m`);
    T(`${(x+r).toFixed(1)} ${(y+r*K).toFixed(1)} ${(x+r*K).toFixed(1)} ${(y+r).toFixed(1)} ${x.toFixed(1)} ${(y+r).toFixed(1)} c`);
    T(`${(x-r*K).toFixed(1)} ${(y+r).toFixed(1)} ${(x-r).toFixed(1)} ${(y+r*K).toFixed(1)} ${(x-r).toFixed(1)} ${y.toFixed(1)} c`);
    T(`${(x-r).toFixed(1)} ${(y-r*K).toFixed(1)} ${(x-r*K).toFixed(1)} ${(y-r).toFixed(1)} ${x.toFixed(1)} ${(y-r).toFixed(1)} c`);
    T(`${(x+r*K).toFixed(1)} ${(y-r).toFixed(1)} ${(x+r).toFixed(1)} ${(y-r*K).toFixed(1)} ${(x+r).toFixed(1)} ${y.toFixed(1)} c ${op}`);
  };
  /* place an image scaled into a maxW x maxH box; anchor "c" centred on x, "l" left edge at x, "r" right edge at x; y = bottom of box */
  const put=(key,x,y,maxW,maxH,anchor)=>{
    const im=IM[key],sc=Math.min(maxW/im.w,maxH/im.h),iw=im.w*sc,ih=im.h*sc;
    const x0=anchor==="l"?x:anchor==="r"?x-iw:x-iw/2;
    T("q "+iw.toFixed(1)+" 0 0 "+ih.toFixed(1)+" "+x0.toFixed(1)+" "+(y+(maxH-ih)/2).toFixed(1)+" cm /Im"+(imKeys.indexOf(key)+1)+" Do Q");
    return iw;
  };
  /* colors: navy #16213c, gold #9a6b10, cyan #0888b8, muted #4d5d85 */
  T("0.96 0.97 1 rg 0 0 "+W+" "+H+" re f");                       /* page tint */
  T("0.086 0.129 0.235 RG 3 w 30 30 "+(W-60)+" "+(H-60)+" re S");  /* outer border */
  T("0.604 0.42 0.063 RG 1 w 38 38 "+(W-76)+" "+(H-76)+" re S");   /* inner gold border */
  /* planet emblem: cyan disc + squashed gold ring */
  T("q 0.031 0.533 0.722 rg"); circle(421,478,16,"f"); T("Q");
  T("q 0.604 0.42 0.063 RG 1.6 w 1 0 0 0.42 421 478 cm"); circle(0,0,26,"S"); T("Q");
  /* centered text helper via width estimate */
  const cx=(y,font,size,text,color,spacing)=>{
    spacing=spacing||0;
    const w=[...text].reduce((a,ch)=>a+(ch===" "?0.28:/[iljtf.,:;'!]/.test(ch)?0.28:/[MW@]/.test(ch)?0.95:0.55),0)*size+spacing*text.length;
    const x=(W-w)/2;
    T("BT /"+font+" "+size+" Tf "+spacing+" Tc "+(color||"0.086 0.129 0.235")+" rg 1 0 0 1 "+x.toFixed(1)+" "+y+" Tm ("+pdfEsc(text)+") Tj ET");
  };
  cx(522,"F2",11,"N U J O O M","0.604 0.42 0.063",2.5);
  if(IM.title)put("title",W/2,408,520,44,"c"); else cx(418,"F1",34,"Certificate of Completion");
  if(IM.certifies)put("certifies",W/2,384,300,24,"c"); else cx(390,"F3",13,"This certifies that","0.298 0.361 0.522");
  let nw;
  if(IM.name){ /* name drawn as an image: fit into 520 x 54 pt box, centred on y=340 */
    nw=Math.max(put("name",W/2,333,520,54,"c"),160);
  }else{
    cx(340,"F1",40,name);
    nw=[...name].reduce((a,ch)=>a+(ch===" "?0.28:0.55),0)*40;
  }
  T("0.604 0.42 0.063 RG 1.2 w "+((W-nw)/2).toFixed(1)+" 322 m "+((W+nw)/2).toFixed(1)+" 322 l S");
  if(IM.body)put("body",W/2,274,640,30,"c"); else cx(285,"F2",14,"has completed the "+track+" track of Nujoom Mission Lab","0.086 0.129 0.235");
  if(IM.count)put("count",W/2,252,300,22,"c"); else cx(262,"F3",12,lessons+" lessons, English and Arabic","0.298 0.361 0.522");
  /* footer: date (left), seal (centre), signature (right) */
  if(IM.date)put("date",70,84,170,22,"l"); else T("BT /F2 12 Tf 0.298 0.361 0.522 rg 1 0 0 1 70 90 Tm ("+pdfEsc(date)+") Tj ET");
  T("0.298 0.361 0.522 RG 0.8 w 70 80 m 220 80 l S");
  /* seal: gold double ring with NUJOOM */
  T("q 0.604 0.42 0.063 RG 1.6 w"); circle(421,118,36,"S"); T("Q");
  T("q 0.604 0.42 0.063 RG 0.7 w"); circle(421,118,31,"S"); T("Q");
  T("q 0.031 0.533 0.722 rg"); circle(421,126,5,"f"); T("Q");
  T("BT /F1 9 Tf 1.5 Tc 0.604 0.42 0.063 rg 1 0 0 1 401 108 Tm (NUJOOM) Tj ET");
  T("BT /F2 6 Tf 1 Tc 0.604 0.42 0.063 rg 1 0 0 1 400 98 Tm (MISSION LAB) Tj ET");
  /* signature */
  if(IM.sig)put("sig",696,99,200,72,"c");
  else T("BT /F4 22 Tf 0.086 0.129 0.235 rg 1 0 0 1 626 104 Tm ("+pdfEsc("Abdelrahman Bassem Ali")+") Tj ET");
  T("0.086 0.129 0.235 RG 1 w 596 98 m 796 98 l S");
  const ctr=(x,y,font,size,text,color)=>{const w=[...text].reduce((a,ch)=>a+(ch===" "?0.28:/[iljtf.,:;'!]/.test(ch)?0.28:/[MW@]/.test(ch)?0.95:0.55),0)*size;
    T("BT /"+font+" "+size+" Tf "+color+" rg 1 0 0 1 "+(x-w/2).toFixed(1)+" "+y+" Tm ("+pdfEsc(text)+") Tj ET")};
  ctr(696,84,"F2",11,"Abdelrahman Bassem Ali","0.086 0.129 0.235");
  if(IM.role)put("role",696,64,150,16,"c"); else ctr(696,70,"F3",10,"Founder, Nujoom","0.298 0.361 0.522");
  if(IM.note)put("note",W/2,44,560,14,"c"); else cx(48,"F3",8,"Issued by Nujoom, an independent learning project. A completion certificate, not an accredited qualification.","0.298 0.361 0.522");
  cx(58,"F2",9,"abdelrahmanbassemali.github.io/Nujoom","0.604 0.42 0.063");

  const objs=[];
  objs[1]="<< /Type /Catalog /Pages 2 0 R >>";
  objs[2]="<< /Type /Pages /Kids [3 0 R] /Count 1 >>";
  objs[3]="<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+W+" "+H+"] /Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R /F4 8 0 R >>"+(imKeys.length?" /XObject << "+imKeys.map((k,n)=>"/Im"+(n+1)+" "+(9+n)+" 0 R").join(" ")+" >>":"")+" >> /Contents 4 0 R >>";
  objs[4]="<< /Length "+c.length+" >>\nstream\n"+c+"endstream";
  objs[5]="<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
  objs[6]="<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
  objs[7]="<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>";
  objs[8]="<< /Type /Font /Subtype /Type1 /BaseFont /ZapfChancery /Encoding /WinAnsiEncoding >>";
  imKeys.forEach((k,n)=>{const img=IM[k];
    let bin="";for(let i=0;i<img.jpeg.length;i++)bin+=String.fromCharCode(img.jpeg[i]);
    objs[9+n]="<< /Type /XObject /Subtype /Image /Width "+img.w+" /Height "+img.h+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+img.jpeg.length+" >>\nstream\n"+bin+"\nendstream";});
  const N=8+imKeys.length;
  let out="%PDF-1.4\n";
  const off=[0];
  for(let i=1;i<=N;i++){off[i]=out.length;out+=i+" 0 obj\n"+objs[i]+"\nendobj\n"}
  const xref=out.length;
  out+="xref\n0 "+(N+1)+"\n0000000000 65535 f \n";
  for(let i=1;i<=N;i++)out+=String(off[i]).padStart(10,"0")+" 00000 n \n";
  out+="trailer\n<< /Size "+(N+1)+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF";
  const bytes=new Uint8Array(out.length);
  for(let i=0;i<out.length;i++)bytes[i]=out.charCodeAt(i)&0xff;
  return bytes;
}
if(typeof module!=="undefined"&&typeof module.exports!=="undefined"){module.exports={buildCertPDF};return}
if(typeof document==="undefined")return;

/* ---------- UI ---------- */
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const t=k=>(typeof STR!=="undefined"&&STR[LANG]&&STR[LANG][k])||k;

if(typeof STR!=="undefined"){
  Object.assign(STR.en,{
    certTitle:"Track certificate",certNamePh:"Your name (Arabic or Latin letters)",
    certBtn:"Download certificate (PDF)",certLocked:"Finish all {n} lessons to unlock ({d} done)",
    certReady:"Track complete! Add your name and download your certificate.",
    certLatin:"Arabic and Latin names both work on the certificate."});
  Object.assign(STR.ar,{
    certTitle:"شهادة إتمام المسار",certNamePh:"اسمك (بحروف عربية أو لاتينية)",
    certBtn:"حمّل الشهادة (PDF)",certLocked:"أكمل كل الدروس ({n}) لتفتح الشهادة (أنجزتَ {d})",
    certReady:"اكتمل المسار! اكتب اسمك وحمّل شهادتك.",
    certLatin:"تعمل الشهادة بالاسم العربي أو اللاتيني."});
}

function stats(a){
  const ds=new Set((JSON.parse(localStorage.getItem("lab-done")||"[]")));
  const ls=$$(".lesson",$("#area-"+a));
  const done=ls.filter(l=>{const k=$(".l-done",l);return k&&ds.has(k.dataset.k)}).length;
  return {done,total:ls.length};
}

function refresh(){
  ["robotics","space","ai","cubesat","rover","rsense","astro","speng","uae","mphys","wx","sdata","gnav","kphys"].forEach(a=>{

    const p=$("#cert-"+a);if(!p)return;
    const s=stats(a),btn=$(".cert-go",p),hint=$(".cert-hint",p);
    const ok=s.total>0&&s.done>=s.total;
    btn.disabled=!ok;
    hint.textContent=ok?t("certReady"):t("certLocked").replace("{n}",s.total).replace("{d}",s.done);
  });
}

/* Draw text with the browser's own shaping (Arabic joins, right-to-left) and return a JPEG on the page tint. */
function textToJpeg(text,o){
  o=o||{};const sz=o.size||96,pad=Math.round(sz/4),cv=document.createElement("canvas"),g=cv.getContext("2d");
  const font=(o.weight||700)+" "+sz+"px system-ui,'Segoe UI',Tahoma,'Noto Naskh Arabic','Noto Sans Arabic',Arial,sans-serif";
  const dir=/[\u0590-\u08FF]/.test(text)?"rtl":"ltr";
  g.font=font;g.direction=dir;
  const w=Math.min(3600,Math.ceil(g.measureText(text).width)+pad*2),h=sz+pad*2;
  cv.width=w;cv.height=h;
  g.fillStyle="#f5f7ff";g.fillRect(0,0,w,h);
  g.font=font;g.direction=dir;
  g.fillStyle=o.color||"#16213c";g.textBaseline="middle";g.textAlign="center";
  g.fillText(text,w/2,h/2+Math.round(sz/24),w-pad);
  const b64=cv.toDataURL("image/jpeg",0.95).split(",")[1],bin=atob(b64),u=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  return {w,h,jpeg:u};
}
const nameToJpeg=n=>textToJpeg(n);

function mount(){
  ["robotics","space","ai","cubesat","rover","rsense","astro","speng","uae","mphys","wx","sdata","gnav","kphys"].forEach(a=>{

    const area=$("#area-"+a);if(!area||$("#cert-"+a))return;
    const sec=document.createElement("section");
    sec.className="panel cert-panel";sec.id="cert-"+a;
    sec.innerHTML='<h2>🏅 '+t("certTitle")+'</h2>'+
      '<p class="hint cert-hint"></p>'+
      '<div class="cert-row"><input type="text" class="cert-name" maxlength="60" dir="auto" placeholder="'+t("certNamePh")+'">'+
      '<button type="button" class="primary cert-go" disabled>🏅 '+t("certBtn")+'</button></div>'+
      '<p class="hint cert-latin">'+t("certLatin")+'</p>';
    area.appendChild(sec);
    const inp=$(".cert-name",sec);
    inp.value=localStorage.getItem("lab-cert-name")||"";
    inp.addEventListener("input",()=>localStorage.setItem("lab-cert-name",inp.value.trim()));
    $(".cert-go",sec).addEventListener("click",()=>{
      const arUI=typeof LANG!=="undefined"&&LANG==="ar";
      const name=(inp.value.trim()||(arUI?"خريج مختبر المهام":"Mission Lab Graduate"));
      const s=stats(a);
      const imgs={sig:sigImg()};
      if(/[^\x20-\x7E\xA0-\xFF]/.test(name))imgs.name=textToJpeg(name);
      const when=new Date();
      if(arUI){
        const C=(t,o)=>textToJpeg(t,Object.assign({size:64,weight:600,color:"#16213c"},o));
        imgs.title=C("شهادة إتمام",{size:96,weight:800});
        imgs.certifies=C("تشهد نجوم بأن",{color:"#4d5d85",weight:500});
        imgs.body=C("أتمّ مسار «"+TRACK_AR[a]+"» في مختبر مهام نجوم");
        imgs.count=C(s.total+" درسًا بالعربية والإنجليزية",{color:"#4d5d85",weight:500});
        imgs.date=C(when.toLocaleDateString("ar-AE-u-nu-latn",{year:"numeric",month:"long",day:"numeric"}),{color:"#4d5d85"});
        imgs.role=C("المؤسس، نجوم",{color:"#4d5d85",weight:500});
        imgs.note=C("صادرة عن نجوم، مشروع تعليمي مستقل. شهادة إتمام وليست مؤهلًا معتمدًا.",{size:48,color:"#4d5d85",weight:500});
      }
      const bytes=buildCertPDF({name,imgs,track:TRACKS[a].en,lessons:s.total,
        date:when.toLocaleDateString("en-GB",{year:"numeric",month:"long",day:"numeric"})});
      const blob=new Blob([bytes],{type:"application/pdf"});
      const u=URL.createObjectURL(blob);
      const link=document.createElement("a");
      link.href=u;link.download="nujoom-"+a+"-certificate.pdf";
      document.body.appendChild(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(u),4000);
    });
  });
  refresh();
}

document.addEventListener("DOMContentLoaded",()=>{mount()});
/* keep unlocked state in sync when lessons are toggled or language changes */
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest(".l-done"))setTimeout(refresh,30)});
new MutationObserver(()=>{/* retranslate static labels on language switch */
  $$(".cert-panel").forEach(p=>{
    $("h2",p).textContent="🏅 "+t("certTitle");
    $(".cert-name",p).placeholder=t("certNamePh");
    $(".cert-go",p).textContent="🏅 "+t("certBtn");
    $(".cert-latin",p).textContent=t("certLatin");
  });
  refresh();
}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
