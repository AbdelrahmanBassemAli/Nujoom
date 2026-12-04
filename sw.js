/* Mission Lab service worker: app shell + photos work offline. AI calls are never cached. */
const V="lab-v100";
const SHELL=["./","index.html","lab.css?v=56","hub.css","lab.js","common.js?v=56","sources.js?v=55","books.js?v=57","space.js","ai.js","listen.js","diagrams.js","motion.js","hub.js?v=59","content.js","polish.css?v=52","najm.js?v=61","najm.css","glow.css","glow.js","glow-content.js","studio.css","studio.js","fun.css?v=23","worlds.css?v=24","worlds.js?v=58","fun.js?v=58","nova-plus.js","manifest.webmanifest","reels-scenes.js?v=22","reels-data.js?v=27","reels-copy.js?v=26","reels.js?v=26","reels.css?v=22","reels4.css?v=28","reels4.js?v=27","videos.js?v=52","launch.js?v=42","consent.js?v=42","launch.css?v=40","theme-auto.css?v=52","theme.css?v=44","theme.js?v=44","cert.css?v=45","cert.js?v=54","share.js?v=53","offline.js?v=49","class.js?v=54","class.css?v=48","perf.css?v=3","kids.css?v=5","audience.js?v=2","kid-content.js?v=3","opening.css?v=1","opening.js?v=1","assets/img/open-bg.webp","station.css?v=1","profile.css?v=1","profile.js?v=1","learn.css?v=1","learn.js?v=1","station.js?v=3","assets/img/hub-bg.webp","assets/img/open-dock.webp","assets/img/lab-robotics.webp","assets/img/lab-ai.webp","gates.css?v=6","gates.js?v=11","mission.css?v=1","mission.js?v=1","bootcall.js","cubesat.js?v=54","rover.js?v=58","levels.js?v=58","elements.js?v=1","assets/najm-mascot.svg","assets/img/stop-robotics.webp","assets/img/stop-space.webp","assets/img/stop-ai.webp","assets/img/stop-cubesat.webp","assets/img/stop-rover.webp","assets/img/stop-books.webp",
"assets/nova.svg","assets/icons/icon-192.png","assets/icons/icon-512.png",
"assets/img/uno.jpg","assets/img/rpi4.jpg","assets/img/iss.jpg","assets/img/hubble.jpg","assets/img/sputnik.jpg","assets/img/galileo.jpg","assets/img/hope-mars.jpg","assets/img/hope-model.jpg","assets/img/gps-launch.jpg","assets/img/cubesat.jpg","assets/img/starlink.jpg","assets/img/ground-station.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&!k.startsWith("lab-media-")).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin)return;
  if(u.pathname.includes("/lab/media/")){e.respondWith(caches.match(r).then(h=>h||fetch(r)));return} /* big media: network-first is opt-in per track (offline.js); serve any cached copy */
  const isImg=u.pathname.includes("/assets/");
  if(isImg){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(r,c));return n})));return}
  e.respondWith(fetch(r).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(r,c));return n}).catch(()=>caches.match(r).then(h=>h||caches.match("index.html"))));
});
