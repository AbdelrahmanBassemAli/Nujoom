const http=require('http'),fs=require('fs');
const get=u=>new Promise(r=>http.get(u,s=>{let d='';s.on('data',c=>d+=c);s.on('end',()=>r(JSON.parse(d)))}));
(async()=>{
const [vid,mode,out]=process.argv.slice(2,5);
const t=(await get('http://127.0.0.1:'+(process.env.DBG||9335)+'/json')).find(x=>x.type==='page');
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0,p={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id&&p[d.id]){p[d.id](d.result);delete p[d.id]}else if(d.method==='Runtime.exceptionThrown'){console.log('EXC',JSON.stringify(d.params.exceptionDetails.exception?.description||d.params.exceptionDetails.text).slice(0,300))}};
const send=(method,params={})=>new Promise(r=>{p[++id]=r;ws.send(JSON.stringify({id,method,params}))});
const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)console.log('EVERR',e.slice(0,40),JSON.stringify(r.exceptionDetails.exception?.description||'').slice(0,300));return r.result?.value};
await send('Page.enable');await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride',{width:960,height:540,deviceScaleFactor:1,mobile:false});
await send('Page.navigate',{url:'http://127.0.0.1:'+(process.env.PORT||8129)+'/'+(process.env.PAGE||'cs.html')+'?'+(process.env.LANG2==='ar'?'l=ar&':'')+'v='+vid});await new Promise(r=>setTimeout(r,1500));
fs.mkdirSync(out,{recursive:true});
await ev('load()');const dur=await ev('DUR');
let times=mode==='all'?[...Array(Math.round(dur*24))].map((_,i)=>i/24):mode.split(',').map(Number);
for(let i=0;i<times.length;i++){await ev('draw('+times[i]+')');const r=await send('Page.captureScreenshot',{format:'jpeg',quality:92});fs.writeFileSync(out+'/'+String(i).padStart(5,'0')+'.jpg',Buffer.from(r.data,'base64'))}
console.log('frames',times.length,'dur',dur);process.exit(0)})();
