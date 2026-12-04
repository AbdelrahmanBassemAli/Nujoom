const cdp=require('/tmp/t/cdp.js');
(async()=>{
 const c=await cdp(9335);const {send,ev,sleep,logs}=c;
 const mode=process.argv[2],W=+process.argv[3]||412,H=+process.argv[4]||915;
 await send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1,mobile:W<600});
 await send('Page.addScriptToEvaluateOnNewDocument',{source:`window.open=()=>null;window.__nav=0;`});
 await send('Page.navigate',{url:'http://localhost:8777/index.html?noopen=1'});await sleep(2000);
 await ev(`localStorage.clear();localStorage.setItem('nj-open','1');${mode==='kid'?"localStorage.setItem('nj-aud','kid');":""}`);
 await send('Page.navigate',{url:'http://localhost:8777/index.html?noopen=1'});await sleep(3000);
 const SEL='button,[role=button],[role=tab],summary,a[href^="#"],input[type=checkbox],input[type=range],select';
 const key=el=>el;
 let n=0,bad=[],seen=new Set();
 for(let round=0;round<500;round++){
  const info=await ev(`(()=>{const seen=window.__seen=window.__seen||new Set();const els=[...document.querySelectorAll('${SEL}')].filter(e=>{const r=e.getBoundingClientRect(),cs=getComputedStyle(e);return r.width>2&&r.height>2&&cs.visibility!=='hidden'&&cs.display!=='none'&&!e.disabled});const sig=e=>(e.id||'')+'|'+(e.className&&e.className.baseVal===undefined?e.className:'')+'|'+(e.textContent||e.getAttribute('aria-label')||'').trim().slice(0,30)+'|'+(e.getAttribute('data-a')||'')+(e.getAttribute('href')||'');const e=els.find(e=>!seen.has(sig(e)));if(!e)return null;seen.add(sig(e));const s=sig(e);if(/aic-ok|aic-no|lab-reset|clear|reset progress|erase|delete/i.test(s)&&/reset|erase|delete|clear/i.test(s)){return {s,skip:1}}try{window.__cur=s;e.scrollIntoView({block:'center'});e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}))}catch(x){return {s,err:String(x)}}return {s}})()`);
  if(!info)break;n++;
  if(info.err)bad.push(info);
  await sleep(120);
  // close overlays
  await ev(`(()=>{document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));const x=document.querySelector('.aic-wrap [data-a="no"],.aic-wrap [data-a="close"]');x&&x.click()})()`);
 }
 const exc=logs.filter(l=>/^EXC/.test(l));
 console.log(mode,W+'x'+H,'clicked',n,'exceptions',exc.length);exc.slice(0,15).forEach(e=>console.log(' ',e.slice(0,200)));
 console.log(bad.slice(0,5));process.exit(0)})()
