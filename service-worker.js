const CACHE_NAME='shv1-pirate-v3';
const urlsToCache=['index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',function(event){self.skipWaiting();event.waitUntil(caches.open(CACHE_NAME).then(function(cache){return cache.addAll(urlsToCache);}));});
self.addEventListener('fetch',function(event){event.respondWith(fetch(event.request).catch(function(){return caches.match(event.request);}));});
self.addEventListener('activate',function(event){event.waitUntil(caches.keys().then(function(cacheNames){return Promise.all(cacheNames.map(function(cacheName){if(cacheName!==CACHE_NAME){return caches.delete(cacheName);}}));}));});
