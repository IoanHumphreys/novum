// Runs before the app: blocks zooming and registers the service worker (offline + notifications).
// Kept in its own file so the Content Security Policy can forbid inline scripts.

// Anti-clickjacking: if another site loads Renuvia inside a frame, hide everything and try to break out.
// (GitHub Pages can't send the frame-ancestors header that would block this outright.)
if (window.top !== window.self) {
  document.documentElement.style.display = 'none';
  try { window.top.location.replace(window.location.href); } catch { /* the browser blocked it: the page stays hidden */ }
}

// Renuvia used to be called Novum: what this phone saved under the old name (the login, the app's data, settings)
// moves to the new name once, here, before the app reads any of it. Something already under the new name wins.
// If the phone's storage is full, the old copy is taken out first to make room, and put back if it still won't fit.
try {
  for (const store of [localStorage, sessionStorage]) {
    for (const k of Object.keys(store)) {
      if (!k.startsWith('novum.')) continue;
      const to = `renuvia.${k.slice(6)}`;
      const v = store.getItem(k);
      if (store.getItem(to) !== null) { store.removeItem(k); continue; }
      try { store.setItem(to, v); store.removeItem(k); }
      catch { store.removeItem(k); try { store.setItem(to, v); } catch { store.setItem(k, v); } }
    }
  }
} catch { /* storage blocked (private browsing): nothing was saved to move */ }

// Startup errors: the app's own error reporting only works once it has started, so anything that stops it
// starting (a file that fails to load, a browser that doesn't support something) is sent from here.
// Same server as js/config.js; at most 3 reports per page load.
(() => {
  let sent = 0;
  // The release this phone has (newest "renuvia-vNN" offline copy), so the admin page can group errors by version
  const version = () => (window.caches ? caches.keys().then((ks) => ks.filter((k) => /^renuvia-v\d+$/.test(k)).sort((a, b) => b.split('-v')[1] - a.split('-v')[1])[0] || 'none') : Promise.resolve('none')).catch(() => 'none');
  const send = (place, message, detail) => version().then((v) => fetch('https://api.renuvia.app/errors', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true,
    body: JSON.stringify({ place, version: v, message: String(message || 'Unknown').slice(0, 300), detail: `${String(detail || '').slice(0, 900)}\n${location.href}` }),
  })).catch(() => {});
  // Not Renuvia's bugs: browser extensions (crypto wallets etc.), other sites' scripts, Cloudflare's analytics beacon
  const noise = (m, d = '') => /window\.ethereum|\bethereum\b|^Script error\.?$|cloudflareinsights\.com/i.test(String(m || '').trim()) || /-extension:\/\//i.test(String(d));
  const report = (message, detail) => {
    if (window.__renuviaBooted || sent >= 3 || noise(message, detail)) return;
    sent++;
    try { send('startup', message, detail); } catch { /* never let reporting break anything */ }
  };
  // Anything the security policy blocks (at most 3 per page load), so a too-strict rule is noticed quickly
  let csp = 0;
  addEventListener('securitypolicyviolation', (e) => {
    if (noise(e.blockedURI, e.sourceFile) || /-extension$/i.test(e.blockedURI || '') || csp++ >= 3) return;
    try { send('csp', `Blocked ${e.effectiveDirective || e.violatedDirective}: ${String(e.blockedURI || 'inline').slice(0, 120)}`, `${e.sourceFile || ''}:${e.lineNumber || 0} ${String(e.sample || '').slice(0, 80)}`); } catch { /* ignore */ }
  });
  addEventListener('error', (e) => {
    // e.message for script errors; for a file that failed to load, e.target is the <script> or <link>
    if (e.target && e.target !== window && (e.target.src || e.target.href)) report('Failed to load ' + (e.target.src || e.target.href), '');
    else report(e.message, `${(e.filename || '').split('/').slice(-2).join('/')}:${e.lineno || 0}\n${e.error?.stack || ''}`);
  }, true);
  addEventListener('unhandledrejection', (e) => report(e.reason?.message || String(e.reason || ''), e.reason?.stack));
  // Nothing thrown, but the app still hasn't drawn anything after 6 seconds
  setTimeout(() => report('App did not start within 6 seconds', `SW: ${navigator.serviceWorker?.controller ? 'yes' : 'no'}`), 6000);
})();

// No pinch or double-tap zoom: Safari ignores user-scalable=no, so block its gesture events too
['gesturestart', 'gesturechange', 'gestureend'].forEach((t) => document.addEventListener(t, (e) => e.preventDefault(), { passive: false }));
document.addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });

if ('serviceWorker' in navigator) {
  // If a page was already controlled and a new worker takes over, a new version is ready
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) return;
    // The app never started (see the self-repair below) and a fresh release just arrived: load it now
    if (!window.__renuviaBooted) { location.reload(); return; }
    window.__renuviaUpdate = true;
    window.dispatchEvent(new Event('renuvia-update'));
  });

  // Self-repair: app.js sets window.__renuviaBooted once it has drawn the screen. If the app was opened through
  // its offline copy and an app file fails to load, or it still hasn't started after 8 seconds, the offline
  // copy is damaged. Throw away the saved files AND the service worker itself, then reload: that load comes
  // straight from the internet (no worker in between), and a fresh worker is installed afterwards.
  // (Clearing only the files wasn't enough on an iPhone in Dec 2026: the old worker stayed in charge and kept
  // failing to pass the new release's files through, so the app never started.)
  // Your data stays on your account; notifications re-subscribe on the next start if they were on.
  // At most once every 2 minutes, so a real outage can't cause a reload loop.
  if (hadController) {
    const repair = () => {
      if (window.__renuviaBooted || window.__renuviaRepairing) return;
      try {
        const last = +localStorage.getItem('renuvia.repairAt') || 0;
        if (Date.now() - last < 120000) return;
        localStorage.setItem('renuvia.repairAt', String(Date.now()));
      } catch { return; }
      window.__renuviaRepairing = true;
      Promise.all([
        navigator.serviceWorker.getRegistrations().then((rs) => Promise.all(rs.map((r) => r.unregister()))),
        caches.keys().then((keys) => Promise.all(keys.filter((k) => !k.startsWith('renuvia-avatars')).map((k) => caches.delete(k)))),
      ]).catch(() => {}).finally(() => location.reload());
    };
    setTimeout(repair, 8000);
    // An app file that fails to load: no need to wait the 8 seconds
    addEventListener('error', (e) => { if (e.target && /\/dist\//.test(e.target.src || e.target.href || '')) setTimeout(repair, 300); }, true);
  }
  // The offline copy isn't running: say why (at most once a day per phone), so it shows on the admin error list as "sw"
  const swProblem = (message, detail) => {
    try {
      const last = +localStorage.getItem('renuvia.swReportAt') || 0;
      if (Date.now() - last < 864e5) return;
      localStorage.setItem('renuvia.swReportAt', String(Date.now()));
    } catch { return; }
    fetch('https://api.renuvia.app/errors', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true,
      body: JSON.stringify({ place: 'sw', version: 'page', message, detail: `${String(detail || '').slice(0, 900)}\n${location.href}` }),
    }).catch(() => {});
  };
  addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').then((reg) => {
      // Check for updates whenever the app comes back to the foreground, every 2 minutes while it's open on screen,
      // and when the connection comes back. (Before, it only checked on coming back, so with Renuvia left open the
      // update banner never came.) A check is one small request for sw.js; nothing downloads unless it changed.
      const check = () => { if (document.visibilityState === 'visible' && navigator.onLine) reg.update().catch(() => {}); };
      document.addEventListener('visibilitychange', check);
      addEventListener('online', check);
      setInterval(check, 120000);
      window.__renuviaCheckUpdate = () => reg.update();
      // 20 seconds in, online, and still no offline copy in charge: report what state the worker is in
      setTimeout(() => {
        if (navigator.serviceWorker.controller || !navigator.onLine) return;
        const st = (w) => (w ? w.state : '-');
        swProblem('Offline copy not running', `active: ${st(reg.active)}, waiting: ${st(reg.waiting)}, installing: ${st(reg.installing)}`);
      }, 20000);
    }).catch((e) => { console.warn('SW failed', e); swProblem('Offline copy could not register', `${e && e.name}: ${e && e.message}`); });
  });
}
