// Renuvia service worker: keeps a complete copy of one release of the app for instant, offline starts.
// Bump VERSION when you deploy changes: phones then download the whole new release and drop the old one.
const VERSION = 'renuvia-v226';
// Cartoon avatars from DiceBear are kept here (separately, so updates don't wipe them) for instant, offline loading
const AVATARS = 'renuvia-avatars-1'; // renamed so any broken copies kept by the old version are dropped
// Nudge ticks from a notification's Done button, waiting for the app to apply them (js/fitness/pending.js reads them)
const PENDING = 'renuvia-pending';
const PENDING_TICKS = 'pending/nudge-ticks.json';
// Images from other sites that are cached: host → [cache, how many to keep]
const KEEP = { 'api.dicebear.com': [AVATARS, 300] };
const ASSETS = [
  // Written by build.mjs: edit the icons here, the rest is replaced on every build
  './',
  'manifest.json',
  'dist/styles-VT75JBVA.css',
  'dist/boot-VDARJYLH.js',
  'dist/app-VI4HFBOO.js',
  'dist/c-2FGPMY5N.js',
  'dist/c-2NBV2JWH.js',
  'dist/c-4SCTDC3T.js',
  'dist/c-6JJONLDE.js',
  'dist/c-74WSMY66.js',
  'dist/c-7EIBXWT6.js',
  'dist/c-7TWQYXWB.js',
  'dist/c-AAFMFFAF.js',
  'dist/c-AOPAD55D.js',
  'dist/c-AOSJQBOV.js',
  'dist/c-ARQZJ3EA.js',
  'dist/c-B2AALS6I.js',
  'dist/c-D3S6JCLC.js',
  'dist/c-DFK4MEQ7.js',
  'dist/c-DMGHTM27.js',
  'dist/c-E34YKDR4.js',
  'dist/c-EEHJXXXF.js',
  'dist/c-ERTUSN6O.js',
  'dist/c-FG52DH4W.js',
  'dist/c-GBG6X7ZY.js',
  'dist/c-GLSXFMUS.js',
  'dist/c-GRMJOKRF.js',
  'dist/c-H5TQJ4K7.js',
  'dist/c-HTYEDXQU.js',
  'dist/c-HYSIRDJJ.js',
  'dist/c-IKIGKNUL.js',
  'dist/c-IVF6HS7X.js',
  'dist/c-IYP74E6C.js',
  'dist/c-KPZ2TN5E.js',
  'dist/c-KV5WZGGY.js',
  'dist/c-LCINK5OG.js',
  'dist/c-LMGENGJV.js',
  'dist/c-NAJ5XUJI.js',
  'dist/c-NO7QW2VY.js',
  'dist/c-NXDNXNUX.js',
  'dist/c-O6U45C42.js',
  'dist/c-OV4O6ZX6.js',
  'dist/c-P3L4YWNP.js',
  'dist/c-PCJOF64R.js',
  'dist/c-PUCBQL4Z.js',
  'dist/c-QIBT6ZTX.js',
  'dist/c-QRCABTXN.js',
  'dist/c-QZ3ALF2H.js',
  'dist/c-RBRED3DO.js',
  'dist/c-RIUIYDQJ.js',
  'dist/c-SANQD2RH.js',
  'dist/c-SZTHDVWB.js',
  'dist/c-T3QVEWKF.js',
  'dist/c-TC5W346N.js',
  'dist/c-UUIAQPE5.js',
  'dist/c-VHFPWSMV.js',
  'dist/c-VQDFT5CV.js',
  'dist/c-WCDDBS5G.js',
  'dist/c-WCZTJ37C.js',
  'dist/c-WZJMED4U.js',
  'dist/c-XCWDNAQS.js',
  'dist/c-Y5SCUESA.js',
  'dist/c-ZQOHGI6H.js',
  'icons/icon-192-v5.png',
  'icons/owner-v1.png',
  'icons/icon-512-v5.png',
  'icons/maskable-512-v5.png',
  'icons/apple-touch-icon-v5.png',
  'icons/favicon-32-v5.png',
];

// A response that can't be the file asked for: the site's page (HTML) sent back for a script or a stylesheet.
// That happened once when a phone asked for a new release's file a moment before it was published everywhere:
// the page was kept as the script and the app couldn't start. Such a copy is never kept or used.
// (Never allowed to break anything itself: if the check can't be made, the file is treated as fine, as before.)
const wrongKind = (url, res) => {
  try { return /\.(js|css)(\?|$)/.test(String(url)) && /text\/html/i.test(res.headers.get('content-type') || ''); } catch { return false; }
};
// Problems installing the offline copy go to the same error list as the app's startup problems
const swReport = (message, detail) => fetch('https://api.renuvia.app/errors', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ place: 'sw', version: VERSION, message, detail: `${String(detail || '').slice(0, 900)}\n${self.navigator.userAgent}` }),
}).catch(() => {});
self.addEventListener('install', (e) => {
  // cache: 'reload' bypasses the browser's HTTP cache so a new version gets fresh files. Every file is checked;
  // if any is missing or wrong the install fails and the phone keeps the working version, trying again later.
  // (Everything is downloaded and checked first, then saved one by one: two installs at once, say a first visit
  // plus an update check, could otherwise trip over each other saving the same file.)
  // If it fails, the reason (which files, and what came back) is sent to the admin error list, place "sw".
  e.waitUntil((async () => {
    const bad = [];
    const got = await Promise.all(ASSETS.map(async (u) => {
      try {
        const res = await fetch(new Request(u, { cache: 'reload' }));
        if (!res.ok || wrongKind(u, res)) bad.push(`${u}: ${res.status} ${res.headers.get('content-type') || ''}${res.redirected ? ' (redirected)' : ''}`);
        return [u, res];
      } catch (err) { bad.push(`${u}: ${err && err.message}`); return null; }
    }));
    if (bad.length) { await swReport('Offline copy failed to download', bad.slice(0, 8).join('\n')); throw new Error('install failed'); }
    try {
      const c = await caches.open(VERSION);
      for (const [u, res] of got) await c.put(u, res);
    } catch (err) { await swReport('Offline copy failed to save', String(err && (err.stack || err.message))); throw err; }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== AVATARS && k !== PENDING).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// The page asks which release this offline copy is (shown at the bottom of Profile)
self.addEventListener('message', (e) => { if (e.data === 'version' && e.source) e.source.postMessage({ swVersion: VERSION }); });
// Push: the server sends { title, body, url, tag }, plus nudge (an id) for a Nudge reminder
self.addEventListener('push', (e) => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch { data = { body: e.data && e.data.text() }; }
  const nudge = typeof data.nudge === 'string' ? data.nudge : '';
  const show = self.registration.showNotification(data.title || 'Renuvia', {
    body: data.body || '',
    tag: data.tag,
    icon: 'icons/icon-192-v5.png',
    badge: 'icons/icon-192-v5.png',
    data: { url: data.url || './', nudge },
    // A Done button to tick it off without opening Renuvia (Android; iPhones don't show buttons on web notifications)
    ...(nudge ? { actions: [{ action: 'tick', title: 'Done' }] } : {}),
  });
  // The number on the Renuvia icon: unseen activity (+1 for a check-in reminder), worked out by the server
  const badge = data.badge && self.navigator.setAppBadge ? self.navigator.setAppBadge(data.badge).catch(() => {}) : null;
  e.waitUntil(Promise.all([show, badge]));
});

// Tap a notification: focus the open app (or open it) on the right tab
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  // Done on a Nudge: note the tick (with the day it was tapped) for the app, and pass it to an open app straight away
  if (e.action === 'tick' && e.notification.data?.nudge) {
    e.waitUntil((async () => {
      const d = new Date();
      const tick = { id: e.notification.data.nudge, day: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` };
      const cache = await caches.open(PENDING);
      const old = await cache.match(PENDING_TICKS).then((r) => (r ? r.json() : [])).catch(() => []);
      await cache.put(PENDING_TICKS, new Response(JSON.stringify([...old, tick].slice(-50)), { headers: { 'Content-Type': 'application/json' } }));
      for (const w of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) w.postMessage({ nudgeTicks: true });
    })());
    return;
  }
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
  const keep = req.method === 'GET' && KEEP[new URL(req.url).hostname];
  if (keep) {
    e.respondWith((async () => {
      const c = await caches.open(keep[0]);
      const hit = await c.match(req.url);
      if (hit) return hit;
      try {
        // Fetched with CORS (DiceBear allows it) so we can see whether it worked, and only good ones are kept.
        // (Needs the host in connect-src: this worker follows the policy sent with sw.js.)
        const res = await fetch(req.url, { mode: 'cors', credentials: 'omit' });
        if (res.ok) {
          await c.put(req.url, res.clone());
          c.keys().then((ks) => ks.length > keep[1] && Promise.all(ks.slice(0, ks.length - keep[1]).map((k) => c.delete(k))));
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
    if (hit && !wrongKind(req.url, hit)) return hit;
    if (hit) await cache.delete(req, { ignoreSearch: true });
    try {
      // A file this release didn't save: fetched by its address, the plainest possible request (passing the page's
      // own module request on, with extra options, can fail on iPhones), checking with the server for a fresh copy
      let res = await fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' });
      // The page came back instead of the script: ask again, past every cache
      if (wrongKind(req.url, res)) res = await fetch(req.url, { cache: 'reload' });
      if (wrongKind(req.url, res)) return Response.error();
      if (res.ok && res.type === 'basic') cache.put(req, res.clone()).catch(() => {});
      return res;
    } catch {
      return (await caches.match(req, { ignoreSearch: true })) || Response.error();
    }
  })());
});
