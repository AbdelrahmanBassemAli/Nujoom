// node frames.js PORT_HTTP PORT_DBG v lang outdir  -> jpg frames at 24fps (960x540)
const [HP,DP,V,LG,OUT]=process.argv.slice(2);
const fs=require('fs');
(async()=>{
 let tgt;for(let i=0;i<60;i++){try{tgt=(await (await fetch('http://127.0.0.1:'+DP+'/json')).json()).find(t=>t.type==='page');if(tgt)break}catch(e){}await new Promise(r=>setTimeout(r,200))}
 const ws=new WebSocket(tgt.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const cb={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id&&cb[d.id])cb[d.id](d)};
 const send=(method,params={})=>new Promise(r=>{const i=++id;cb[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
 const ev=async e=>(await send('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true})).result.result.value;
 await send('Emulation.setDeviceMetricsOverride',{width:960,height:540,deviceScaleFactor:1,mobile:false});
 await send('Page.navigate',{url:`http://127.0.0.1:${HP}/scene.html?v=${V}&lang=${LG}`});
 for(let i=0;i<50;i++){if(await ev('window.READY===1'))break;await new Promise(r=>setTimeout(r,200))}
 await new Promise(r=>setTimeout(r,500));
 const dur=await ev('D.dur');const n=Math.floor(dur*24);fs.mkdirSync(OUT,{recursive:true});
 const only=process.env.ONLY?process.env.ONLY.split(',').map(Number):null;
 for(let f=0;f<n;f++){
  if(only&&!only.includes(f))continue;
  await ev(`draw(${f/24})`);
  const s=await send('Page.captureScreenshot',{format:'jpeg',quality:82});
  fs.writeFileSync(`${OUT}/${String(f+1).padStart(5,'0')}.jpg`,Buffer.from(s.result.data,'base64'));
 }
 console.log('frames',n,dur);process.exit(0)})();
