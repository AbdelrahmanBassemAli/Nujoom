/* Mission Lab service worker: app shell + photos work offline. AI calls are never cached. */
const V="lab-v306";
const SHELL=["./","index.html","bundle-v38.js?v=306","lab.css?v=56","hub.css?v=158","polish.css?v=52","najm.css","glow.css","studio.css","fun.css?v=23","worlds.css?v=24","manifest.webmanifest","reels.css?v=22","reels4.css?v=33","reels5.css?v=3","touch.css?v=1","emerald-auto.css?v=2","emerald.css?v=3","mars-auto.css?v=2","mars.css?v=1","nebula-auto.css?v=2","nebula.css?v=1","ocean-auto.css?v=2","ocean.css?v=1","desert-auto.css?v=2","desert.css?v=1","launch.css?v=40","theme-auto.css?v=53","theme.css?v=44","cert.css?v=46","class.css?v=48","perf.css?v=4","uae.css?v=1","fixes.css?v=10","pylab.css?v=1","capstone.css?v=1","progress.css?v=1","placement.css?v=1","check.css?v=1","pyworker.js?v=2","skulpt.min.js?v=1","skulpt-stdlib.js?v=1","phys.css?v=4","sdata.css?v=1","kids.css?v=5","opening.css?v=2","assets/img/open-bg.webp","station.css?v=3","profile.css?v=1","learn.css?v=1","flash.css?v=1","labs.css?v=2","assets/img/hub-bg.webp","assets/img/open-dock.webp","assets/img/lab-robotics.webp","assets/img/lab-ai.webp","gates.css?v=6","mission.css?v=1","assets/najm-mascot.svg","assets/img/stop-robotics.webp","assets/img/stop-space.webp","assets/img/stop-ai.webp","assets/img/stop-cubesat.webp","assets/img/stop-rover.webp","assets/img/stop-books.webp","assets/nova.svg","assets/icons/icon-192.png","assets/icons/icon-512.png","assets/img/uno.jpg","assets/img/rpi4.jpg","assets/img/iss.jpg","assets/img/hubble.jpg","assets/img/sputnik.jpg","assets/img/galileo.jpg","assets/img/hope-mars.jpg","assets/img/hope-model.jpg","assets/img/gps-launch.jpg","assets/img/cubesat.jpg","assets/img/starlink.jpg","assets/img/ground-station.jpg","nujoom.css?v=1","nujoom.js?v=1","assets/fonts/fonts.css","assets/fonts/Almarai-400-arabic.woff2","assets/fonts/Almarai-700-arabic.woff2","assets/fonts/Almarai-800-arabic.woff2","assets/fonts/NotoKufiArabic-200-arabic.woff2","assets/fonts/NotoKufiArabic-500-arabic.woff2","assets/fonts/NotoKufiArabic-700-arabic.woff2","assets/fonts/NotoKufiArabic-900-arabic.woff2","assets/fonts/Inter-300-latin.woff2","assets/fonts/Inter-400-latin.woff2","assets/fonts/Inter-500-latin.woff2","assets/img/nj-earth.jpg","assets/img/nj-orbit.jpg","assets/img/nj-robotics.jpg","assets/img/nj-sun.jpg","assets/img/nj-cubesat.jpg","assets/img/nj-speng.jpg","assets/img/nj-lab.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&!k.startsWith("lab-media-")).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
async function media(r,u){
  const h=await caches.match(u.origin+u.pathname,{ignoreSearch:true});
  if(!h)return fetch(r);
  const rg=r.headers.get("range"),m=rg&&/^bytes=(\d*)-(\d*)$/.exec(rg);
  if(!m)return h;
  const b=await h.clone().arrayBuffer(),n=b.byteLength,s0=m[1]===""?Math.max(0,n-(+m[2])):+m[1],e0=m[1]===""||m[2]===""?n-1:Math.min(+m[2],n-1);
  if(s0>=n)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+n}});
  return new Response(b.slice(s0,e0+1),{status:206,headers:{"Content-Type":h.headers.get("content-type")||"video/mp4","Content-Range":"bytes "+s0+"-"+e0+"/"+n,"Content-Length":String(e0-s0+1),"Accept-Ranges":"bytes"}});
}
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method==="GET"&&/\/(?:nujoom-media\/[^/]+|media\/[^/]+|robotintro-kid-(?:ar|en))\.(mp4|jpg)$/.test(u.pathname)){e.respondWith(media(r,u));return}
  if(r.method!=="GET"||u.origin!==location.origin)return;
  const isImg=u.pathname.includes("/assets/");
  if(isImg){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(r,c));return n})));return}
  if(r.mode==="navigate"){
    /* the page itself: network first, short timeout, and the fresh copy replaces the stored shell so an installed app never boots the build it was installed with */
    const net=fetch(r,{cache:"no-store"}).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put("./",c));return n});
    const to=new Promise((_,rej)=>setTimeout(()=>rej(new Error("timeout")),4000));
    e.respondWith(Promise.race([net,to]).catch(()=>caches.match("./",{ignoreSearch:true}).then(h=>h||caches.match("index.html",{ignoreSearch:true})).then(h=>h||caches.match(r,{ignoreSearch:true})).then(h=>h||net)));
    return;
  }
  e.respondWith(fetch(r).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(r,c));return n}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match("./",{ignoreSearch:true}))));
});
