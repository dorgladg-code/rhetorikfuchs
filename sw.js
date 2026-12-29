/* Rhetorikfuchs als App: zuerst immer das Netz (damit Neues sofort ankommt), ohne Netz die zuletzt gespeicherte Fassung. Keine Daten an Dritte. */
var C="rf-v2";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(["/","/icon-192.png","/icon-512.png","/manifest.webmanifest"]).catch(function(){});}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);if(u.origin!==location.origin)return;
 e.respondWith((r.mode==="navigate"?fetch(r.url,{cache:"no-cache",credentials:"same-origin"}):fetch(r)).then(function(res){if(res&&res.ok&&(r.mode==="navigate"||/\.(png|webmanifest)$/.test(u.pathname))){var cp=res.clone();caches.open(C).then(function(c){c.put(r.mode==="navigate"?"/":r,cp);});}return res;}).catch(function(){return caches.match(r.mode==="navigate"?"/":r).then(function(m){return m||caches.match("/");});}));});
