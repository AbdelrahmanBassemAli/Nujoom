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
  satml:{en:"Deep Learning for Satellites",lessons:0},
  ctrlest:{en:"Control & Estimation",lessons:0},
  orbmech:{en:"Orbital Mechanics",lessons:0},

  kphys:{en:"Number & Force Lab",lessons:0}
};

const TRACK_AR={robotics:"الروبوتات",space:"المدارات والفضاء",ai:"الذكاء الاصطناعي ببايثون",cubesat:"تصميم الكيوبسات",rover:"المركبات الجوالة",rsense:"الاستشعار عن بعد",astro:"علم الفلك",speng:"هندسة الفضاء",uae:"الفضاء في الإمارات",mphys:"رياضيات وفيزياء الفضاء",wx:"طقس الفضاء والإشعاع",sdata:"بيانات الفضاء ببايثون",gnav:"الملاحة و GNSS",satml:"التعلم العميق للأقمار الصناعية",ctrlest:"التحكم والتقدير",orbmech:"ميكانيكا المدارات",kphys:"معمل الأرقام والقوى"};
/* the Nujoom nova logo on the certificate background (#0a1534, JPEG, 512x512) */
const LOGO_B64="/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgICAgMCAgIDAwMDBAYEBAQEBAgGBgUGCQgKCgkICQkKDA8MCgsOCwkJDRENDg8QEBEQCgwSExIQEw8QEBD/2wBDAQMDAwQDBAgEBAgQCwkLEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBD/wAARCAIAAgADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD84qKKK+tPKCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACivXh+yd8dT8DP+Gix4O/4onHm/avtcXn+R5vlef5G7f5e/jOM4+bG35q8hpRlGXwsGmtwooopgFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFejfAP4B/ED9pDx+nw5+HEFk2o/ZZL6ea+nMVvbW8ZVWkkYKzY3Oi/KpOWHFHx8+AfxA/Zv8fv8OfiPBZLqP2WO+gmsZzLb3NvIWVZI2Kq2NyOvzKDlTxU88ebkvqPldr9DzmiiiqEFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAHsQ/a2+Oy/Av/hnMeLo/+EJ8swfZvsUPn+R5vneT5+3fs384znHy52/LXjtFFKMYx+FA23uFFFFMAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD0b4B/Hz4gfs3+P0+I3w4nsl1H7LJYzw30Blt7m3kKs0cihlbG5Eb5WByo5o+Pnx8+IH7SHj9/iN8R57JtR+yx2MENjAYre2t4yzLHGpZmxud2+Zicsea85oqeSPNz21HzO1ugUUUVQgooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACtXwr4V1/xv4hsfCnhfTzfarqUnk2tuJEj8x8E43OQo4B5JArKr339hTRP7b/ae8IIU3JavcTsPrC6D/x6RaxxFX2FGVTsm/uKpx55qPc8X8VeFde8E+Ib7wp4o082Oq6bJ5N1bmRJPLfAONyEqeCOQSKyq98/bp0T+xP2nvF8YTaty9vMo+kCIf8Ax5GrwOnh6vtqUandJ/eFSPJNx7BRRRWpIUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUAE9KkSFm60AR0YJ7VaS19qnS19qlySHYoCNj2r7A/4JheGpNR+P8Ad65ImYdK0hznHSRpEYH/AL5ikr5TW19q/Qv/AIJaeFRa6R448YvFgTSR2KOR/FGnQf8AgT+leLxBi1hssrVO0WduX0fa4mEfM8f/AOCnnht9O/aAttbjTEOq6ShzjrIsrsf/AB2WOvkAxsO1fo7/AMFSfCv2rS/BHjFIsiKSSydwO8icA/8AgN+tfns1r7UcP4tYnLKNTvFBmFH2WJnHzMkgjqKK0Wtfakt9JvL+4S0sLSa5nlOEihjLux9ABya9tSTOJqxn0V7B4R/ZO+OXi8pJD4Pk0m2fH7/V3FqF+sZ/e/khr23wh/wT+sYwk/j3x7NM38dtpMAQD/ttLkn/AL9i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FFFFABRRRQAUUUUAFFFFABXv37CWuHQv2n/CEnmbFumuYGP/AGwdx+ZQCvAa1fCnirX/AAR4hsfFfhfUDY6rpsnm2twI0k8t8EZ2uCp4J4INY4il7ejKl3TX3lU5ck1Lsex/txaydZ/aX8Vtv3La/ZYFP/bBHb/x52rwetXxT4p17xr4hvvFXie/N7qmoyebc3BjRPMfAGdqAKOAOAAKyqeHp+xpRp9kkFSXPJy7hRRRWpIUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUV9bfsLR/sTvpvjb/AIavktFvyluukfbjd+X9nKyecYfs3Pm7tnX5sbdn8dfKerDTRqt6NFMx08XEn2Qz48ww7js3Y43bcZ96iM+aTjZ6DcbJMq0UUVYgooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAK7v/hRfxZ/4VN/wvT/hCb3/AIQT7V9j/tnfH5Xm+Z5f3N3mbfM+Tft27vlzniuEru/+F6fFn/hU3/Ci/wDhNr3/AIQT7V9s/sbZH5Xm+Z5n39vmbfM+fZu27vmxnmplzacv9Iat1OEoooqhBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQB7t+y5+1H/wzR/wmf8AxbPRfF3/AAl2lpp3/Exk2fZdu/8A2G3xt5nzx/Lu2L8wxXhNFFSoJNyW7G22rBRRRVCCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/9k=";
function b64Img(b64,w,h){const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return{w,h,jpeg:u}}
function logoImg(){return b64Img(LOGO_B64,512,512)}

function pdfEsc(s){return s.replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)")}
function winAnsi(s){ /* keep only WinAnsi-safe printable Latin */
  return s.replace(/[–—]/g,"-").replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[^\x20-\x7E\xA0-\xFF]/g,"?");
}

function buildCertPDF(o){
  const W=842,H=595; /* A4 landscape */
  const IM=o.imgs||{};           /* canvas-shaped text lines (Arabic), the signature and the logo */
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
    T(`${(x-r).toFixed(1)} ${(y-r*K).toFixed(1)} ${(x-r*K).toFixed(1)} ${(y-r).toFixed(1)} ${(x-r).toFixed(1)} ${(y-r).toFixed(1)} c`);
    T(`${(x+r*K).toFixed(1)} ${(y-r).toFixed(1)} ${(x+r).toFixed(1)} ${(y-r*K).toFixed(1)} ${(x+r).toFixed(1)} ${y.toFixed(1)} c ${op}`);
  };
  /* place an image scaled into a maxW x maxH box; anchor "c" centred on x, "l" left edge at x, "r" right edge at x; y = bottom of box */
  const put=(key,x,y,maxW,maxH,anchor)=>{
    const im=IM[key],sc=Math.min(maxW/im.w,maxH/im.h),iw=im.w*sc,ih=im.h*sc;
    const x0=anchor==="l"?x:anchor==="r"?x-iw:x-iw/2;
    T("q "+iw.toFixed(1)+" 0 0 "+ih.toFixed(1)+" "+x0.toFixed(1)+" "+(y+(maxH-ih)/2).toFixed(1)+" cm /Im"+(imKeys.indexOf(key)+1)+" Do Q");
    return iw;
  };
  /* Nujoom space palette: background #0a1534, cyan #56e4ff, violet #ac8bff, gold #ffd479,
     ink #eef1ff, soft #dfe6ff, muted #8ea0d0 */
  const CY="0.337 0.894 1",VI="0.675 0.545 1",GD="1 0.831 0.475",INK="0.933 0.945 1",SOFT="0.875 0.902 1",MUT="0.557 0.627 0.816";
  T("0.039 0.082 0.204 rg 0 0 "+W+" "+H+" re f");               /* space background */
  /* starfield: fixed pseudo-random dots so every certificate looks the same */
  let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
  T("q");
  for(let i=0;i<70;i++){
    const sx=44+rnd()*(W-88),sy=44+rnd()*(H-88),sr=0.4+rnd()*0.8,sg=(0.45+rnd()*0.55).toFixed(2);
    T(sg+" "+sg+" "+sg+" rg");circle(sx,sy,sr,"f");
  }
  T("Q");
  T(CY+" RG 2.5 w 26 26 "+(W-52)+" "+(H-52)+" re S");           /* outer cyan border */
  T(VI+" RG 0.9 w 34 34 "+(W-68)+" "+(H-68)+" re S");           /* inner violet border */
  if(IM.logo)put("logo",W/2,450,104,104,"c");                   /* the Nujoom nova logo */
  /* centered text helper via width estimate */
  const cx=(y,font,size,text,color,spacing)=>{
    spacing=spacing||0;
    const w=[...text].reduce((a,ch)=>a+(ch===" "?0.28:/[iljtf.,:;'!]/.test(ch)?0.28:/[MW@]/.test(ch)?0.95:0.55),0)*size+spacing*text.length;
    const x=(W-w)/2;
    T("BT /"+font+" "+size+" Tf "+spacing+" Tc "+(color||INK)+" rg 1 0 0 1 "+x.toFixed(1)+" "+y+" Tm ("+pdfEsc(text)+") Tj ET");
  };
  cx(430,"F2",11,"N U J O O M",GD,2.5);
  if(IM.title)put("title",W/2,380,520,44,"c"); else cx(390,"F1",34,"Certificate of Completion",INK);
  if(IM.certifies)put("certifies",W/2,356,300,24,"c"); else cx(362,"F3",13,"This certifies that",MUT);
  let nw;
  if(IM.name){ /* name drawn as an image: fit into 520 x 54 pt box, centred on y=314 */
    nw=Math.max(put("name",W/2,307,520,54,"c"),160);
  }else{
    cx(314,"F1",40,name,GD);
    nw=[...name].reduce((a,ch)=>a+(ch===" "?0.28:0.55),0)*40;
  }
  T(CY+" RG 1.2 w "+((W-nw)/2).toFixed(1)+" 296 m "+((W+nw)/2).toFixed(1)+" 296 l S");
  if(IM.body)put("body",W/2,248,640,30,"c"); else cx(259,"F2",14,"has completed the "+track+" track of Nujoom Mission Lab",SOFT);
  if(IM.count)put("count",W/2,226,300,22,"c"); else cx(236,"F3",12,lessons+" lessons, English and Arabic",MUT);
  /* footer: date (left), small logo (centre), signature (right) */
  if(IM.date)put("date",70,84,170,22,"l"); else T("BT /F2 12 Tf "+MUT+" rg 1 0 0 1 70 90 Tm ("+pdfEsc(date)+") Tj ET");
  T(VI+" RG 0.8 w 70 80 m 220 80 l S");
  if(IM.logo)put("logo",421,82,56,56,"c");
  /* signature */
  /* generic stylized script signature (not a real handwritten signature) */
  T("BT /F4 22 Tf 0 Tc "+SOFT+" rg 1 0 0 1 606 104 Tm ("+pdfEsc("Abdelrahman B. Ali")+") Tj ET");
  T(SOFT+" RG 0.9 w 612 102 m 660 97 740 111 780 103 c S");
  T(SOFT+" RG 1 w 596 98 m 796 98 l S");
  const ctr=(x,y,font,size,text,color)=>{const w=[...text].reduce((a,ch)=>a+(ch===" "?0.28:/[iljtf.,:;'!]/.test(ch)?0.28:/[MW@]/.test(ch)?0.95:0.55),0)*size;
    T("BT /"+font+" "+size+" Tf 0 Tc "+color+" rg 1 0 0 1 "+(x-w/2).toFixed(1)+" "+y+" Tm ("+pdfEsc(text)+") Tj ET")};
  ctr(696,84,"F2",11,"Abdelrahman Bassem Ali",INK);
  if(IM.role)put("role",696,64,150,16,"c"); else ctr(696,70,"F3",10,"Founder, Nujoom",MUT);
  if(IM.note)put("note",W/2,42,560,14,"c"); else cx(46,"F3",8,"Issued by Nujoom, an independent learning project. A completion certificate, not an accredited qualification.",MUT);
  cx(58,"F2",9,"abdelrahmanbassemali.github.io/Nujoom",CY);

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
    certLatin:"Arabic and Latin names both work on the certificate.",certShare:"Share your certificate"});
  Object.assign(STR.ar,{
    certTitle:"شهادة إتمام المسار",certNamePh:"اسمك (بحروف عربية أو لاتينية)",
    certBtn:"حمّل الشهادة (PDF)",certLocked:"أكمل كل الدروس ({n}) لتفتح الشهادة (أنجزتَ {d})",
    certReady:"اكتمل المسار! اكتب اسمك وحمّل شهادتك.",
    certLatin:"تعمل الشهادة بالاسم العربي أو اللاتيني.",certShare:"شارك شهادتك"});
}

function stats(a){
  const ds=new Set((JSON.parse(localStorage.getItem("lab-done")||"[]")));
  const ls=$$(".lesson",$("#area-"+a));
  const done=ls.filter(l=>{const k=$(".l-done",l);return k&&ds.has(k.dataset.k)}).length;
  return {done,total:ls.length};
}

function refresh(){
  ["robotics","space","ai","cubesat","rover","rsense","astro","speng","uae","mphys","wx","sdata","gnav","satml","ctrlest","orbmech","kphys"].forEach(a=>{

    const p=$("#cert-"+a);if(!p)return;
    const s=stats(a),btn=$(".cert-go",p),hint=$(".cert-hint",p);
    const lessonsOk=s.total>0&&s.done>=s.total;
    /* CubeSat track: the certificate also needs one launched Mission Capstone mission (apply what you learned) */
    let cap=true;if(a==="cubesat"){try{cap=Object.keys((JSON.parse(localStorage.getItem("nj-capstone"))||{}).done||{}).length>0}catch(e){cap=false}}
    const ok=lessonsOk&&cap;
    btn.disabled=!ok;const sh=$(".cert-share",p);if(sh)sh.disabled=!ok;
    hint.textContent=ok?t("certReady"):(lessonsOk&&!cap?(typeof LANG!=="undefined"&&LANG==="ar"?"أتممت الدروس! الخطوة الأخيرة: صمّم قمراً وأطلقه في «مشروع المهمة» (من الصفحة الرئيسية أو المعامل).":"Lessons done! Last step: design a satellite and launch it in Mission Capstone (from Home or Labs)."):t("certLocked").replace("{n}",s.total).replace("{d}",s.done));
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
  g.fillStyle=o.bg||"#0a1534";g.fillRect(0,0,w,h);
  g.font=font;g.direction=dir;
  g.fillStyle=o.color||"#ffd479";g.textBaseline="middle";g.textAlign="center";
  g.fillText(text,w/2,h/2+Math.round(sz/24),w-pad);
  const b64=cv.toDataURL("image/jpeg",0.95).split(",")[1],bin=atob(b64),u=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  return {w,h,jpeg:u};
}
const nameToJpeg=n=>textToJpeg(n);

/* Share image: 1200x630 PNG card drawn with the browser's own text shaping (Arabic joins, RTL). Web Share with a file where supported, else download. */
function shareCanvas(o){
  return new Promise(res=>{
    const W=1200,H=630,cv=document.createElement("canvas");cv.width=W;cv.height=H;const g=cv.getContext("2d"),ar=o.ar;
    g.fillStyle="#0a1534";g.fillRect(0,0,W,H);
    let seed=7;const rnd=()=>((seed=(seed*1103515245+12345)&0x7fffffff)/0x7fffffff);
    for(let i=0;i<110;i++){g.globalAlpha=.2+rnd()*.5;g.fillStyle=rnd()>.5?"#fff":"#cfe6ff";g.beginPath();g.arc(rnd()*W,rnd()*H,rnd()*1.5+.4,0,7);g.fill()}
    g.globalAlpha=1;
    g.strokeStyle="#56e4ff";g.lineWidth=5;g.strokeRect(22,22,W-44,H-44);
    g.strokeStyle="#ac8bff";g.lineWidth=2;g.strokeRect(36,36,W-72,H-72);
    const FF="system-ui,'Segoe UI',Tahoma,'Noto Naskh Arabic','Noto Sans Arabic',Arial,sans-serif";
    const line=(txt,y,font,col,ls)=>{g.font=font+" "+FF;g.fillStyle=col;g.textAlign="center";g.textBaseline="middle";g.direction=/[\u0590-\u08FF]/.test(txt)?"rtl":"ltr";try{g.letterSpacing=ls||"0px"}catch(e){}g.fillText(txt,W/2,y,W-160);try{g.letterSpacing="0px"}catch(e){}};
    const finish=()=>{
      line("NUJOOM",178,"700 34px","#ffd479","10px");
      line(ar?"شهادة إتمام":"Certificate of Completion",240,"800 58px","#ffffff");
      line(ar?"تشهد نجوم بأن":"Nujoom certifies that",296,"500 28px","#9fb0e0");
      let nm=o.name,sz=76;g.font="800 "+sz+"px "+FF;while(g.measureText(nm).width>W-200&&sz>34){sz-=4;g.font="800 "+sz+"px "+FF}
      line(nm,376,"800 "+sz+"px","#ffd479");
      line(ar?("أتمّ مسار «"+o.trackAr+"»"):("completed the "+o.track+" path"),450,"600 36px","#eaf0ff");
      line(o.date,492,"500 26px","#9fb0e0");
      line("abdelrahmanbassemali.github.io/Nujoom",540,"600 24px","#56e4ff");
      line(ar?"مشروع تعليمي مستقل. شهادة إتمام وليست مؤهلًا معتمدًا.":"An independent learning project. A completion certificate, not an accredited qualification.",574,"500 18px","#7f90c4");
      if(cv.toBlob)cv.toBlob(b=>res(b),"image/png");else res(null);
    };
    const im=new Image();im.onload=()=>{g.drawImage(im,W/2-62,40,124,124);finish()};im.onerror=finish;
    im.src="data:image/jpeg;base64,"+LOGO_B64;
  });
}
async function shareCert(a,name,btn){
  const ar=typeof LANG!=="undefined"&&LANG==="ar";
  btn.disabled=true;
  try{
    const when=new Date();
    const blob=await shareCanvas({ar,name,track:TRACKS[a].en,trackAr:TRACK_AR[a],
      date:ar?when.toLocaleDateString("ar-AE-u-nu-latn",{year:"numeric",month:"long",day:"numeric"}):when.toLocaleDateString("en-GB",{year:"numeric",month:"long",day:"numeric"})});
    if(!blob)return;
    const fname="nujoom-"+a+"-certificate.png",file=new File([blob],fname,{type:"image/png"});
    const text=ar?("أتممت مسار "+TRACK_AR[a]+" في مختبر مهام نجوم!"):("I completed the "+TRACKS[a].en+" path in the Nujoom Mission Lab!");
    const url="https://abdelrahmanbassemali.github.io/Nujoom/";
    let shared=false;
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      try{await navigator.share({files:[file],title:"Nujoom",text:text,url:url});shared=true}catch(err){if(err&&err.name==="AbortError")return}
    }
    if(!shared){
      const u=URL.createObjectURL(blob),l=document.createElement("a");l.href=u;l.download=fname;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);
    }
  }catch(e){}finally{btn.disabled=stats(a).done<stats(a).total}
}
window.NJCERT_SHARE={shareCanvas};

function mount(){
  ["robotics","space","ai","cubesat","rover","rsense","astro","speng","uae","mphys","wx","sdata","gnav","satml","ctrlest","orbmech","kphys"].forEach(a=>{

    const area=$("#area-"+a);if(!area||$("#cert-"+a))return;
    const sec=document.createElement("section");
    sec.className="panel cert-panel";sec.id="cert-"+a;
    sec.innerHTML='<h2>🏅 '+t("certTitle")+'</h2>'+
      '<p class="hint cert-hint"></p>'+
      '<div class="cert-row"><input type="text" class="cert-name" maxlength="60" dir="auto" placeholder="'+t("certNamePh")+'">'+
      '<button type="button" class="primary cert-go" disabled>🏅 '+t("certBtn")+'</button>'+
      '<button type="button" class="cert-share" disabled>📤 '+t("certShare")+'</button></div>'+
      '<p class="hint cert-latin">'+t("certLatin")+'</p>';
    area.appendChild(sec);
    const inp=$(".cert-name",sec);
    inp.value=localStorage.getItem("lab-cert-name")||"";
    inp.addEventListener("input",()=>localStorage.setItem("lab-cert-name",inp.value.trim()));
    $(".cert-share",sec).addEventListener("click",()=>{
      const arUI=typeof LANG!=="undefined"&&LANG==="ar";
      shareCert(a,inp.value.trim()||(arUI?"خريج مختبر المهام":"Mission Lab Graduate"),$(".cert-share",sec));
    });
    $(".cert-go",sec).addEventListener("click",()=>{
      const arUI=typeof LANG!=="undefined"&&LANG==="ar";
      const name=(inp.value.trim()||(arUI?"خريج مختبر المهام":"Mission Lab Graduate"));
      const s=stats(a);
      const imgs={logo:logoImg()};
      if(/[^\x20-\x7E\xA0-\xFF]/.test(name))imgs.name=textToJpeg(name);
      const when=new Date();
      if(arUI){
        const C=(t,o)=>textToJpeg(t,Object.assign({size:64,weight:600,color:"#dfe6ff"},o));
        imgs.title=C("شهادة إتمام",{size:96,weight:800,color:"#ffd479"});
        imgs.certifies=C("تشهد نجوم بأن",{color:"#8ea0d0",weight:500});
        imgs.body=C("أتمّ مسار «"+TRACK_AR[a]+"» في مختبر مهام نجوم");
        imgs.count=C(s.total+" درسًا بالعربية والإنجليزية",{color:"#8ea0d0",weight:500});
        imgs.date=C(when.toLocaleDateString("ar-AE-u-nu-latn",{year:"numeric",month:"long",day:"numeric"}),{color:"#8ea0d0"});
        imgs.role=C("المؤسس، نجوم",{color:"#8ea0d0",weight:500});
        imgs.note=C("صادرة عن نجوم، مشروع تعليمي مستقل. شهادة إتمام وليست مؤهلًا معتمدًا.",{size:48,color:"#8ea0d0",weight:500});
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
window.addEventListener("nj-capstone",()=>setTimeout(refresh,30));
new MutationObserver(()=>{/* retranslate static labels on language switch */
  $$(".cert-panel").forEach(p=>{
    $("h2",p).textContent="🏅 "+t("certTitle");
    $(".cert-name",p).placeholder=t("certNamePh");
    $(".cert-go",p).textContent="🏅 "+t("certBtn");const sb=$(".cert-share",p);if(sb)sb.textContent="📤 "+t("certShare");
    $(".cert-latin",p).textContent=t("certLatin");
  });
  refresh();
}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
