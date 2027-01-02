/* App dibuka dari simpanan di perangkat, jadi cepat dan jalan tanpa internet. Versi baru dicek di belakang. */
const S='toko-charlie',F=['./','manifest.webmanifest','ikon-180.png','ikon-192.png','ikon-512.png','online-1.js','pindai-1.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(S).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function cek(c,lama){
  const r=await fetch('./',{cache:'no-cache'});if(!r.ok||r.redirected)return;
  const b=await r.clone().text();if(!b.includes('Toko Charlie POS')||!b.trimEnd().endsWith('</html>'))return;   /* halaman masuk Wi-Fi atau unduhan putus tidak boleh menggantikan app */
  const a=lama?await lama.text():'';if(a===b)return;
  await c.put('./',r);if(a)for(const k of await self.clients.matchAll())k.postMessage('baru');
}
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
  if(e.request.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(S),m=await c.match('./');
    if(m){e.waitUntil(cek(c,m.clone()).catch(()=>{}));return m}return fetch(e.request)})());return}
  e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request)));
});
