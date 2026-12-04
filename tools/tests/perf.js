const cdp=require('/tmp/t/cdp.js');
(async()=>{
 const c=await cdp(9334);const {send,ev,sleep,logs}=c;
 const prof=process.argv[2]||'mobile';
 await send('Emulation.setDeviceMetricsOverride',{width:412,height:915,deviceScaleFactor:2,mobile:true});
 await send('Network.enable');await send('Network.setCacheDisabled',{cacheDisabled:true});
 if(prof==='mobile'){await send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1.6*1024*1024/8,uploadThroughput:750*1024/8});await send('Emulation.setCPUThrottlingRate',{rate:4})}
 let bytes=0;c.ws.addEventListener('message',m=>{const d=JSON.parse(m.data);if(d.method==='Network.loadingFinished')bytes+=d.params.encodedDataLength});
 const t0=Date.now();
 await send('Page.addScriptToEvaluateOnNewDocument',{source:`window.__lcp=0;new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});`});
 await send('Page.navigate',{url:'https://abdelrahmanbassemali.github.io/Nujoom/?noopen=1'});
 await sleep(prof==='mobile'?25000:8000);
 const r=await ev(`(()=>{const n=performance.getEntriesByType('navigation')[0],p=performance.getEntriesByType('paint');const res=performance.getEntriesByType('resource');return JSON.stringify({dcl:Math.round(n.domContentLoadedEventEnd),load:Math.round(n.loadEventEnd),fp:p.map(x=>x.name+':'+Math.round(x.startTime)),lcp:Math.round(window.__lcp),nres:res.length,js:res.filter(x=>/\\.js/.test(x.name)).length,largest:res.sort((a,b)=>b.transferSize-a.transferSize).slice(0,6).map(x=>x.name.split('/').pop()+':'+Math.round(x.transferSize/1024)+'KB')})})()`);
 console.log(prof,r,'total KB',Math.round(bytes/1024));process.exit(0)})()
