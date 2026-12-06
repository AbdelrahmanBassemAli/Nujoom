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

function pdfEsc(s){return s.replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)")}
function winAnsi(s){ /* keep only WinAnsi-safe printable Latin */
  return s.replace(/[–—]/g,"-").replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[^\x20-\x7E\xA0-\xFF]/g,"?");
}

function buildCertPDF(o){
  const W=842,H=595; /* A4 landscape */
  const img=o.nameImg||null;
  const name=img?"":winAnsi(o.name),track=winAnsi(o.track),date=winAnsi(o.date);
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
  cx(522,"F2",11,"NUJOOM  SPACE  ENGINEERS","0.604 0.42 0.063",2.5);
  cx(418,"F1",34,"Certificate of Completion");
  cx(390,"F3",13,"This certifies that","0.298 0.361 0.522");
  let nw;
  if(img){ /* name drawn as an image: fit into 520 x 54 pt box, centred on y=340 */
    const sc=Math.min(520/img.w,54/img.h),iw=img.w*sc,ih=img.h*sc;
    T("q "+iw.toFixed(1)+" 0 0 "+ih.toFixed(1)+" "+((W-iw)/2).toFixed(1)+" "+(333).toFixed(1)+" cm /Im1 Do Q");
    nw=Math.max(iw,160);
  }else{
    cx(340,"F1",40,name);
    nw=[...name].reduce((a,ch)=>a+(ch===" "?0.28:0.55),0)*40;
  }
  T("0.604 0.42 0.063 RG 1.2 w "+((W-nw)/2).toFixed(1)+" 322 m "+((W+nw)/2).toFixed(1)+" 322 l S");
  cx(285,"F2",14,"has completed the "+track+" track of Nujoom Mission Lab","0.086 0.129 0.235");
  cx(262,"F3",12,lessons+" lessons, English and Arabic","0.298 0.361 0.522");
  /* footer: date + signature */
  T("BT /F2 12 Tf 0.298 0.361 0.522 rg 1 0 0 1 70 90 Tm ("+pdfEsc(date)+") Tj ET");
  /* signature block: script-style rendering until a scanned signature image replaces the Tj below */
  T("BT /F4 20 Tf 0.086 0.129 0.235 rg 1 0 0 1 622 110 Tm ("+pdfEsc("Abdelrahman Bassem")+") Tj ET"); /* swap for an image XObject when the signature image arrives */
  T("0.086 0.129 0.235 RG 1 w 620 100 m 772 100 l S");
  T("BT /F2 11 Tf 0.086 0.129 0.235 rg 1 0 0 1 640 84 Tm (Abdelrahman Bassem) Tj ET");
  T("BT /F3 10 Tf 0.298 0.361 0.522 rg 1 0 0 1 640 70 Tm (Founder, Nujoom Space Engineers) Tj ET");
  cx(58,"F2",9,"abdelrahmanbassemali.github.io/Nujoom","0.604 0.42 0.063");

  const objs=[];
  objs[1]="<< /Type /Catalog /Pages 2 0 R >>";
  objs[2]="<< /Type /Pages /Kids [3 0 R] /Count 1 >>";
  objs[3]="<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+W+" "+H+"] /Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R /F4 8 0 R >>"+(img?" /XObject << /Im1 9 0 R >>":"")+" >> /Contents 4 0 R >>";
  objs[4]="<< /Length "+c.length+" >>\nstream\n"+c+"endstream";
  objs[5]="<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
  objs[6]="<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
  objs[7]="<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>";
  objs[8]="<< /Type /Font /Subtype /Type1 /BaseFont /ZapfChancery /Encoding /WinAnsiEncoding >>";
  if(img){
    let bin="";for(let i=0;i<img.jpeg.length;i++)bin+=String.fromCharCode(img.jpeg[i]);
    objs[9]="<< /Type /XObject /Subtype /Image /Width "+img.w+" /Height "+img.h+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+img.jpeg.length+" >>\nstream\n"+bin+"\nendstream";
  }
  const N=img?9:8;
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

/* Draw a name with the browser's own text shaping (Arabic joins, right-to-left) and return a JPEG on the page tint. */
function nameToJpeg(name){
  const sz=96,pad=24,cv=document.createElement("canvas"),g=cv.getContext("2d");
  const font="700 "+sz+"px system-ui,'Segoe UI',Tahoma,'Noto Naskh Arabic','Noto Sans Arabic',Arial,sans-serif";
  g.font=font;g.direction=/[\u0590-\u08FF]/.test(name)?"rtl":"ltr";
  const w=Math.min(2400,Math.ceil(g.measureText(name).width)+pad*2),h=sz+pad*2;
  cv.width=w;cv.height=h;
  g.fillStyle="#f5f7ff";g.fillRect(0,0,w,h);
  g.font=font;g.direction=/[\u0590-\u08FF]/.test(name)?"rtl":"ltr";
  g.fillStyle="#16213c";g.textBaseline="middle";g.textAlign="center";
  g.fillText(name,w/2,h/2+4,w-pad);
  const b64=cv.toDataURL("image/jpeg",0.95).split(",")[1],bin=atob(b64),u=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  return {w,h,jpeg:u};
}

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
      const name=(inp.value.trim()||"Mission Lab Graduate");
      const s=stats(a);
      const nameImg=/[^\x20-\x7E\xA0-\xFF]/.test(name)?nameToJpeg(name):null;
      const bytes=buildCertPDF({name,nameImg,track:TRACKS[a].en,lessons:s.total,
        date:new Date().toLocaleDateString("en-GB",{year:"numeric",month:"long",day:"numeric"})});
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
