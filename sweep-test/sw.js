/* the offline worker — the page kept on the phone; a new build (a new version) replaces it */
var V='sfo-sweeptest-fdc54284689d', FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','scanner/zxing_reader.wasm'];
self.addEventListener('install',function(e){ e.waitUntil(caches.open(V).then(function(c){ return c.addAll(FILES); }).then(function(){ return self.skipWaiting(); })); });
self.addEventListener('activate',function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k!==V && k.indexOf('sfo-sweeptest-')===0; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });
self.addEventListener('fetch',function(e){ if(e.request.method!=='GET') return;
  e.respondWith(fetch(e.request).then(function(r){ var copy=r.clone(); caches.open(V).then(function(c){ c.put(e.request,copy); }); return r; })
   .catch(function(){ return caches.match(e.request,{ignoreSearch:true}).then(function(m){ return m||caches.match('index.html'); }); })); });   /* the network first (a new build shows at once), the phone's copy when offline */
