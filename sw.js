const CACHE = 's1-explorer2-40e02d6108';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png', "img/u1-3fd88ce041.jpg", "img/u1-79c25a8d0d.jpg", "img/u1-7bf90a6ca9.jpg", "img/u1-a6b48ee2e9.png", "img/u1-f7af22fdc3.jpg", "img/u2-233953db19.png", "img/u2-246dabee5c.png", "img/u2-2d297773c5.png", "img/u2-394855346f.png", "img/u2-505b63f9a7.png", "img/u2-557586d736.jpg", "img/u2-5a34430ee7.png", "img/u2-5f66c0a7b9.png", "img/u2-6eb3c427f3.jpg", "img/u2-844d0ee1e4.png", "img/u2-85c9d8cfa8.png", "img/u2-8f30c953f5.png", "img/u2-9833e624dc.png", "img/u2-b61b7b0b2b.png", "img/u2-beb6a322c9.png", "img/u2-c23d3f7184.jpg", "img/u2-c938eb7232.jpg", "img/u2-d8695b6c47.jpg", "img/u2-df8161bfa1.jpg", "img/u2-eb0c3af048.jpg", "img/u2-ef6145e853.png", "img/u2-f415e927e3.png", "img/u2-ffb22d281a.png", "img/u3-0128d041e1.png", "img/u3-0279f6d2ee.png", "img/u3-116e954a2d.png", "img/u3-1a549ec13c.png", "img/u3-1f971aeed8.png", "img/u3-303b84c9eb.png", "img/u3-3831187a82.png", "img/u3-3ae1648031.png", "img/u3-3b75f05a8c.png", "img/u3-3fd88ce041.jpg", "img/u3-44c5ab8368.jpg", "img/u3-4b5387a0db.jpg", "img/u3-4e62222d0d.png", "img/u3-61c6d52533.png", "img/u3-7bf90a6ca9.jpg", "img/u3-7e8bad873e.jpg", "img/u3-88718b5620.jpg", "img/u3-8d9724556a.png", "img/u3-8ead5e9733.jpg", "img/u3-9489354936.png", "img/u3-95fe69cbf2.png", "img/u3-97a3ffcc5e.png", "img/u3-9d652785f7.png", "img/u3-a6b48ee2e9.png", "img/u3-acc6a6fd8a.png", "img/u3-b65da3355d.png", "img/u3-bba27d329b.png", "img/u3-c1e2ff73b4.png", "img/u3-ddc8829563.jpg", "img/u3-e0090bd809.png", "img/u3-f699e7b1d2.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {   // the page: try the internet first so updates arrive, fall back to the saved copy
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  // everything else (pictures, printed pages, icons, Google fonts): saved copy first, then the internet
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  })));
});
