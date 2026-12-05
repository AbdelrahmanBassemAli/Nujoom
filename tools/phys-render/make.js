// usage: node make.js <set k|m> <lang> <idx 1-8> <wav> <outdir> ; needs repo served on :8123 and chrome on :9333
const fs=require('fs'),cp=require('child_process'),cdp=require('/tmp/nj/tools/tests/cdp.js');
function load(f,name){const src=fs.readFileSync('/tmp/nj/'+f,'utf8');const m=src.match(new RegExp('const '+name+'=\\[[\\s\\S]*?\\n\\];'));return eval('('+m[0].replace('const '+name+'=','').replace(/;$/,'')+')')}
(async()=>{
const [set,lang,idx,wav,out,fpsA]=process.argv.slice(2);const FPS=+(fpsA||10);
const L=set==='k'?load('kphys.js','KPL'):load('mphys.js','MPL');const l=L[idx-1][lang];
const dur=+cp.execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${wav}`).toString();
const sents=(l.body+' '+l.cap).split(/(?<=[.!?\u061f])\s+/).filter(Boolean);
const tot=sents.reduce((a,s)=>a+s.length+8,0);let acc=0;const segs=sents.map(s=>{acc+=(s.length+8)/tot*(dur-.3);return{text:s,end:acc+.3}});segs[segs.length-1].end=dur;
const c=await cdp(9333);await c.send('Emulation.setDeviceMetricsOverride',{width:960,height:540,deviceScaleFactor:1,mobile:false});
await c.send('Page.navigate',{url:'http://127.0.0.1:8123/tools/phys-render/scene.html'});await c.sleep(1200);
await c.ev('setup('+JSON.stringify({lang,kid:set==='k',k:idx-1,hue:set==='k'?[210,260,190,300,150,40,330,230][idx-1]:[230,200,260,215,180,280,15,205][idx-1],title:l.title,segs})+')');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const n=Math.ceil(dur*FPS);
for(let i=0;i<n;i++){await c.ev('draw('+(i/FPS)+')');const r=await c.send('Page.captureScreenshot',{format:'jpeg',quality:85});fs.writeFileSync(out+'/'+String(i).padStart(5,'0')+'.jpg',Buffer.from(r.data,'base64'));
 if(i===Math.floor(n*.4))fs.writeFileSync(out+'.poster.jpg',Buffer.from(r.data,'base64'))}
console.log('frames',n,dur);process.exit(0)})();
