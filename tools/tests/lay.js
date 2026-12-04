const cdp=require('/tmp/t/cdp.js');
(async()=>{
 const c=await cdp(9336);const {send,ev,sleep}=c;
 const [W,H,mode]=[+process.argv[2],+process.argv[3],process.argv[4]];
 await send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1,mobile:W<600});
 await send('Page.navigate',{url:'http://localhost:8777/index.html?noopen=1'});await sleep(1500);
 await ev(`localStorage.clear();localStorage.setItem('nj-open','1');${mode==='kid'?"localStorage.setItem('nj-aud','kid');":""}`);
 await send('Page.navigate',{url:'http://localhost:8777/index.html?noopen=1'});await sleep(3000);
 const res=[];
 const tabs=await ev(`[...document.querySelectorAll('[role=tab],nav button,.tabs button,.areas button,[data-area]')].filter(e=>e.getBoundingClientRect().width>0).map((e,i)=>i+':'+(e.textContent||'').trim().slice(0,20))`);
 const n=await ev(`document.querySelectorAll('[role=tab],nav button,.tabs button,.areas button,[data-area]').length`);
 for(let i=0;i<n;i++){
  await ev(`(()=>{const e=[...document.querySelectorAll('[role=tab],nav button,.tabs button,.areas button,[data-area]')][${i}];e&&e.click()})()`);await sleep(500);
  const r=await ev(`(()=>{const w=document.documentElement.scrollWidth,iw=innerWidth;const small=[...document.querySelectorAll('button,a,[role=button]')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&(r.height<32||r.width<32)&&r.top<innerHeight*3}).length;const off=[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>iw+4&&getComputedStyle(e).position!=='fixed'&&!e.closest('[style*="overflow"],.scroll,.rail,.carousel')}).slice(0,3).map(e=>e.tagName+'.'+String(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className).slice(0,25));return JSON.stringify({sw:w,iw,small,off})})()`);
  res.push(i+' '+r);
 }
 console.log(mode,W+'x'+H,'tabs',n);res.forEach(x=>console.log(' ',x));process.exit(0)})()
