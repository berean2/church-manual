// 내용을 고치면 VERSION도 바꿔야 새 파일이 저장됩니다.
const VERSION='manual-71dc6484',FILES=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "img/camera.jpg", "img/monitor.jpg", "img/obs1.jpg", "img/obs2.jpg", "img/power.jpg", "img/rec.jpg", "img/screen.jpg", "img/yt1.jpg", "img/yt2.jpg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('manual-')&&x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// 인터넷이 되면 최신 화면, 안 되면 저장해 둔 화면
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 e.respondWith(q.mode==='navigate'?fetch(q).catch(()=>caches.match('./')):caches.match(q).then(r=>r||fetch(q)))});
