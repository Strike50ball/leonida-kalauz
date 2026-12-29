/* Leonida Kalauz service worker: offline gyorsítótár az app-héjhoz és az adat-/képfájlokhoz. */
var LK_CACHE = 'leonida-kalauz-web-v4';
var LK_ASSETS = [
  './',
  'index.html',
  'styles.css',
  'app.js',
  'data.js',
  'images-ui.js',
  'images-missions.js',
  'images-missions-2.js',
  'images-missions-3.js',
  'images-missions-4.js',
  'images-easter.js',
  'images-collectibles-1.js',
  'images-collectibles-2.js',
  'images-collectibles-3.js',
  'images-collectibles-4.js',
  'images-collectibles-5.js',
  'images-collectibles-6.js',
  'images-collectibles-7.js',
  'images-collectibles-8.js',
  'images-collectibles-9.js',
  'images-collectibles-10.js',
  'images-collectibles-11.js',
  'images-collectibles-12.js',
  'images-collectibles-13.js',
  'manifest.webmanifest'
];
self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(LK_CACHE).then(function (c) { return c.addAll(LK_ASSETS); })
      .then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k.indexOf('leonida-kalauz-') === 0 && k !== LK_CACHE;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(LK_CACHE).then(function (c) { c.put('index.html', copy); });
        return res;
      }).catch(function () { return caches.match('index.html'); })
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      return hit || fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(LK_CACHE).then(function (c) { c.put(e.request, copy); });
        return res;
      });
    })
  );
});
