const http=require('http');
const get=u=>new Promise((r,j)=>http.get(u,s=>{let d='';s.on('data',c=>d+=c);s.on('end',()=>r(JSON.parse(d)))}).on('error',j));
module.exports=async function(port,pre){
  const t=(await get(`http://localhost:${port}/json`)).find(x=>x.type==='page');
  const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const cb={};const logs=[];
  ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id&&cb[d.id]){cb[d.id](d.result||d.error);delete cb[d.id]}
    if(d.method==='Runtime.consoleAPICalled')logs.push(d.params.args.map(a=>a.value).join(' '));
    if(d.method==='Runtime.exceptionThrown')logs.push('EXC '+(d.params.exceptionDetails.exception&&d.params.exceptionDetails.exception.description||d.params.exceptionDetails.text));
    if(d.method==='Log.entryAdded')logs.push('LOG '+d.params.entry.text+' '+(d.params.entry.url||''));};
  const send=(method,params={})=>new Promise(r=>{const i=++id;cb[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
  await send('Runtime.enable');await send('Page.enable');await send('Log.enable');
  const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});return r.result?r.result.value:r};
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const shot=async f=>{const r=await send('Page.captureScreenshot',{format:'png'});require('fs').writeFileSync(f,Buffer.from(r.data,'base64'))};
  return {send,ev,sleep,shot,logs,ws};
};
