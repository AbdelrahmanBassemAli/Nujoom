"use strict";
/* Share cards: on quiz completion, generate a 1200x630 PNG card client-side
   (canvas only, no dependencies, works offline) and share or download it. */
(function(){

const TRACK={robotics:"Robotics",space:"Orbits & Space",ai:"AI in Python",cubesat:"CubeSat Design",rover:"Planetary Rovers"};

function roundRect(g,x,y,w,h,r){
  g.beginPath();
  g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);
  g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();
}

function drawCard(g,W,H,o){
  /* background */
  const bg=g.createLinearGradient(0,0,W,H);
  bg.addColorStop(0,"#0a1330");bg.addColorStop(.55,"#050b1b");bg.addColorStop(1,"#101c45");
  g.fillStyle=bg;g.fillRect(0,0,W,H);
  /* stars */
  let seed=42;
  const rnd=()=>((seed=(seed*1103515245+12345)&0x7fffffff)/0x7fffffff);
  for(let i=0;i<90;i++){
    const x=rnd()*W,y=rnd()*H,r=rnd()*1.6+.4;
    g.globalAlpha=.25+rnd()*.55;g.fillStyle=rnd()>.5?"#ffffff":"#cfe6ff";
    g.beginPath();g.arc(x,y,r,0,7);g.fill();
  }
  g.globalAlpha=1;
  /* accent frame */
  const edge=g.createLinearGradient(0,0,W,0);
  edge.addColorStop(0,"#56e4ff");edge.addColorStop(.5,"#ac8bff");edge.addColorStop(1,"#ffd479");
  g.strokeStyle=edge;g.lineWidth=3;roundRect(g,24,24,W-48,H-48,26);g.stroke();
  /* planet emblem */
  g.save();g.translate(W/2,150);
  g.fillStyle="#0888b8";g.beginPath();g.arc(0,0,34,0,7);g.fill();
  g.strokeStyle="#ffd479";g.lineWidth=5;
  g.save();g.scale(1,.42);g.beginPath();g.arc(0,0,58,0,7);g.stroke();g.restore();
  g.restore();
  /* text */
  g.textAlign="center";g.textBaseline="middle";
  g.fillStyle="#ffd479";g.font="700 30px 'DM Sans',system-ui,sans-serif";
  try{g.letterSpacing="8px"}catch(e){}
  g.fillText("NUJOOM MISSION LAB",W/2+4,238);
  try{g.letterSpacing="0px"}catch(e){}
  g.fillStyle="#f0f4ff";g.font="900 130px 'DM Sans',system-ui,sans-serif";
  g.fillText(o.score+" / "+o.total,W/2,350);
  g.fillStyle="#a0aec5";g.font="600 34px 'DM Sans',system-ui,sans-serif";
  g.fillText(o.line,W/2,440);
  g.fillStyle="#56e4ff";g.font="700 26px 'DM Sans',system-ui,sans-serif";
  g.fillText("abdelrahmanbassemali.github.io/Nujoom",W/2,548);
  g.fillStyle="#4d5d85";g.font="600 22px 'DM Sans',system-ui,sans-serif";
  g.fillText("Nujoom Space Engineers",W/2,584);
}

function makeCard(o){
  return new Promise((res,rej)=>{
    const W=1200,H=630,cv=document.createElement("canvas");
    cv.width=W;cv.height=H;
    const g=cv.getContext("2d");
    drawCard(g,W,H,o);
    if(cv.toBlob)cv.toBlob(b=>b?res(b):rej(new Error("toBlob failed")),"image/png");
    else rej(new Error("toBlob unsupported"));
  });
}
/* test hook: draw onto a provided canvas */
window.NJSHARE={drawCard,makeCard};

document.addEventListener("click",async e=>{
  const b=e.target.closest&&e.target.closest(".q-share");
  if(!b)return;
  b.disabled=true;
  const a=b.dataset.area,score=+b.dataset.score,total=+b.dataset.total;
  const line=(typeof STR!=="undefined"&&LANG==="ar")?"Quiz score · "+TRACK[a]:"Quiz score · "+TRACK[a];
  try{
    const blob=await makeCard({score,total,line});
    const file=new File([blob],"nujoom-quiz-"+a+".png",{type:"image/png"});
    if(navigator.canShare&&navigator.canShare({files:[file]})){
      await navigator.share({files:[file],title:"Nujoom Mission Lab"});
    }else{
      const u=URL.createObjectURL(blob);
      const link=document.createElement("a");
      link.href=u;link.download=file.name;document.body.appendChild(link);
      link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);
    }
  }catch(err){/* user cancelled share or generation failed: stay quiet */}
  b.disabled=false;
});
})();
