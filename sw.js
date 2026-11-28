// Novum service worker: keeps a complete copy of one release of the app for instant, offline starts.
// Bump VERSION when you deploy changes: phones then download the whole new release and drop the old one.
const VERSION = 'novum-v66';
// Cartoon avatars from DiceBear are kept here (separately, so updates don't wipe them) for instant, offline loading
const AVATARS = 'novum-avatars-2'; // renamed so any broken copies kept by the old version are dropped
const ASSETS = [
  // Written by build.mjs: edit the icons here, the rest is replaced on every build
  './',
  'manifest.json',
  'dist/styles-LS5OJKVN.css',
  'dist/boot-ZGDCMZIW.js',
  'dist/app-FDD5AMEY.js',
  'dist/c-4NJM2GXC.js',
  'dist/c-6MHCU3VM.js',
  'dist/c-AAJF4QMY.js',
  'dist/c-B3FXC4OP.js',
  'dist/c-CXYN3PG4.js',
  'dist/c-EFJX4U6Q.js',
  'dist/c-EJOEN275.js',
  'dist/c-EYV76UW5.js',
  'dist/c-HTFALCW2.js',
  'dist/c-I572ARG4.js',
  'dist/c-JQ47VFV6.js',
  'dist/c-JVQZKQTD.js',
  'dist/c-K36DXS66.js',
  'dist/c-KCA6TJWG.js',
  'dist/c-NX6V23XD.js',
  'dist/c-OZXOQ3WE.js',
  'dist/c-SJUV5H3X.js',
  'dist/c-TLTC7WGW.js',
  'dist/c-VDHX4EFZ.js',
  'dist/c-WBA475PG.js',
  'dist/c-WVP7IS44.js',
  'dist/c-WWFVBSP3.js',
  'dist/c-YJQ2UKYE.js',
  'dist/c-YLPWRRBQ.js',
  'icons/icon-192-v3.png',
  'icons/icon-512-v3.png',
  'icons/maskable-512-v3.png',
  'icons/apple-touch-icon-v3.png',
  'icons/favicon-32-v3.png',
];

self.addEventListener('install', (e) => {
  // cache: 'reload' bypasses the browser's HTTP cache so a new version gets fresh files
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== AVATARS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Push: the server sends { title, body, url, tag }
self.addEventListener('push', (e) => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch { data = { body: e.data && e.data.text() }; }
  const show = self.registration.showNotification(data.title || 'Novum', {
    body: data.body || '',
    tag: data.tag,
    icon: 'icons/icon-192-v3.png',
    badge: 'icons/icon-192-v3.png',
    data: { url: data.url || './' },
  });
  // The number on the Novum icon: unseen activity (+1 for a check-in reminder), worked out by the server
  const badge = data.badge && self.navigator.setAppBadge ? self.navigator.setAppBadge(data.badge).catch(() => {}) : null;
  e.waitUntil(Promise.all([show, badge]));
});

// Tap a notification: focus the open app (or open it) on the right tab
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL(e.notification.data?.url || './', self.registration.scope).href;
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) {
      if (w.url.startsWith(self.registration.scope)) { await w.focus(); if ('navigate' in w) await w.navigate(url); return; }
    }
    await self.clients.openWindow(url);
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method === 'GET' && new URL(req.url).hostname === 'api.dicebear.com') {
    e.respondWith((async () => {
      const c = await caches.open(AVATARS);
      const hit = await c.match(req.url);
      if (hit) return hit;
      try {
        // Fetched with CORS (DiceBear allows it) so we can see whether it worked, and only good ones are kept.
        // (Needs api.dicebear.com in connect-src: this worker follows the policy sent with sw.js.)
        const res = await fetch(req.url, { mode: 'cors', credentials: 'omit' });
        if (res.ok) {
          await c.put(req.url, res.clone());
          c.keys().then((ks) => ks.length > 300 && Promise.all(ks.slice(0, ks.length - 300).map((k) => c.delete(k))));
        }
        return res;
      } catch { return Response.error(); }
    })());
    return;
  }
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  // Page loads: always the latest page from the network, the cached one when offline
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => { if (res.ok && !res.redirected) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put('./', copy)); } return res; })
        .catch(() => caches.match('./'))
    );
    return;
  }

  // App files: always from this version's cache, so every file comes from the same release.
  // Never refresh them in the background: that once mixed yesterday's and today's files (the phone's own
  // browser cache handed back old copies) and the app couldn't start. New versions arrive by bumping VERSION.
  // Files not cached yet are fetched fresh, skipping the browser cache, and kept.
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req, { cache: 'no-cache' });
      if (res.ok && res.type === 'basic') cache.put(req, res.clone());
      return res;
    } catch {
      return (await caches.match(req, { ignoreSearch: true })) || Response.error();
    }
  })());
});
