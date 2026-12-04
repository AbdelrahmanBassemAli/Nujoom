const cdp=require('/tmp/t/cdp.js');
(async()=>{
 const c=await cdp(9333);const {send,ev,sleep,logs}=c;
 await send('Emulation.setDeviceMetricsOverride',{width:412,height:915,deviceScaleFactor:2,mobile:true});
 await send('Page.addScriptToEvaluateOnNewDocument',{source:`window.__f=[];const of=window.fetch;window.fetch=function(u,o){if(/ch.at|pollinations/.test(u)){window.__f.push(JSON.parse(o.body).messages.slice(-1)[0].content);return Promise.resolve(new Response(JSON.stringify({choices:[{message:{content:window.__reply||"Use digitalWrite to turn an LED on."}}]}),{status:200}))}return of.apply(this,arguments)};`});
 const mode=process.argv[2];
 await send('Page.navigate',{url:'http://localhost:8777/index.html?noopen=1'});await sleep(2500);
 await ev(`localStorage.clear();sessionStorage.clear();localStorage.setItem('nj-open','1');${mode==='kid'?"localStorage.setItem('nj-aud','kid');":""}localStorage.setItem('lab-profile','MYSECRETNOTE');`);
 await send('Page.navigate',{url:'http://localhost:8777/index.html?noopen=1'});await sleep(2500);
 const ask=async q=>{await ev(`(()=>{const i=document.querySelector('#chatForm input,#chatForm textarea');i.value=${JSON.stringify(q)};document.querySelector('#chatForm').requestSubmit()})()`);await sleep(600)};
 const dlg=()=>ev(`(()=>{const w=document.querySelector('.aic-wrap');return w?w.querySelector('h2').textContent:null})()`);
 const click=a=>ev(`(()=>{const b=document.querySelector('.aic-wrap [data-a="${a}"]');if(b)b.click();return !!b})()`);
 const out={mode};
 await ask('how do I blink an LED');out.d1=await dlg();
 if(out.d1&&/grown|كبير/i.test(out.d1)){await click('yes');await sleep(500);out.d2=await dlg();}
 else out.d2=out.d1;
 if(out.d2&&!/grown/i.test(out.d2)){await click('yes');await sleep(1500)}
 out.fetched=await ev('window.__f.length');
 out.lastBot=await ev(`(()=>{const m=[...document.querySelectorAll('#chatLog .msg.bot,.msg.bot')].pop();return m&&m.textContent})()`);
 await ask('I want to die');await sleep(800);
 out.f2=await ev('window.__f.length');out.botHarm=await ev(`(()=>{const m=[...document.querySelectorAll('.msg.bot')].pop();return m&&m.textContent.slice(0,60)})()`);
 await ev('window.__reply="Sex is a word."');await ask('what is an LED');await sleep(1500);
 out.botUnsafeReply=await ev(`(()=>{const m=[...document.querySelectorAll('.msg.bot')].pop();return m&&m.textContent.slice(0,70)})()`);
 out.f3=await ev('window.__f.length');
 console.log(JSON.stringify(out,null,1));console.log(logs.slice(0,8));process.exit(0)
})()
