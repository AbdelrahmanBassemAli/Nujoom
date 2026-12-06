// usage: node make.js <idx 1..8> <lang en|ar> <wav> <outdir> [fps]
const cdp=require('/home/sandbox/Nujoom/tools/tests/cdp.js');
const fs=require('fs'),cp=require('child_process');
function loadGNL(){const L=fs.readFileSync('/home/sandbox/Nujoom/gnav.js','utf8').split('\n');
 const i1=L.findIndex(l=>l.startsWith('const GNL=[')),i2=L.findIndex(l=>l.startsWith('window.GNL'));
 return eval('(()=>{'+L.slice(i1,i2).join('\n')+';return GNL})()')}
(async()=>{
const [idx,lang,wav,out,fpsA]=process.argv.slice(2);const FPS=+(fpsA||10);
const l=loadGNL()[idx-1][lang];
const dur=+cp.execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${wav}`).toString();
const sents=(l.body+' '+l.cap).split(/(?<=[.!?\u061f])\s+/).filter(Boolean);
const tot=sents.reduce((a,s)=>a+s.length+8,0);let acc=0;const segs=sents.map(s=>{acc+=(s.length+8)/tot*(dur-.3);return{text:s,end:acc+.3}});segs[segs.length-1].end=dur;
const hues=[215,200,230,190,240,20,150,270];
const c=await cdp(9333);await c.send('Emulation.setDeviceMetricsOverride',{width:960,height:540,deviceScaleFactor:1,mobile:false});
await c.send('Page.navigate',{url:'http://127.0.0.1:8123/tools/gnav-render/scene.html'});await c.sleep(1200);
await c.ev('setup('+JSON.stringify({lang,kid:false,k:idx-1,hue:hues[idx-1],title:l.title,segs})+')');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const n=Math.ceil(dur*FPS);
for(let i=0;i<n;i++){await c.ev('draw('+(i/FPS)+')');const r=await c.send('Page.captureScreenshot',{format:'jpeg',quality:85});fs.writeFileSync(out+'/'+String(i).padStart(5,'0')+'.jpg',Buffer.from(r.data,'base64'));
 if(i===Math.floor(n*.4))fs.writeFileSync(out+'.poster.jpg',Buffer.from(r.data,'base64'))}
console.log('frames',n,dur);process.exit(0)})().catch(e=>{console.error('ERR',e);process.exit(1)});
