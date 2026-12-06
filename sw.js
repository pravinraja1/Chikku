/* Offline: cache the invite shell; stale-while-revalidate for pages, icons and Google Fonts. Bump V to force a refresh. */
var V='amira-v1',SHELL=['./','index.html','manifest.webmanifest','qr-baptism-card.png','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);
 if(r.method!=='GET')return;
 var font=/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(u.origin!==location.origin&&!font)return;            // never cache the Wishes endpoint or other cross-origin calls
 e.respondWith(caches.open(V).then(function(c){return c.match(r,{ignoreSearch:!font}).then(function(hit){
  var net=fetch(r).then(function(res){if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(function(){return hit});
  return hit||net})}))});
