// Smoke test: opens the built app (dist/) in headless Chrome with a made-up account and walks through every tab
// and the main screens. Fails (exit 1) on any page error, console error, or a screen that doesn't open.
// Run before pushing: `npm run smoke`. Needs Chrome (CHROME=path to override) and Node with WebSocket
// (Node 22, or Node 20 with --experimental-websocket, which the npm script adds).
// Nothing here talks to the real server: the API is on another origin, so its calls simply fail (offline).
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium-browser', '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((p) => fs.existsSync(p));
if (!CHROME) { console.error('Chrome not found. Set CHROME=/path/to/chrome'); process.exit(1); }
const PORT = 8000 + Math.floor(Math.random() * 900);
const DBG = PORT + 1000;

/* ---------- a tiny static server for the repo ---------- */
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(PORT);

/* ---------- a made-up account with enough data to fill every screen ---------- */
const DAY = 864e5, now = Date.now();
const iso = (t) => new Date(t).toISOString().slice(0, 16);
const key = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const set = (kg, r) => ({ kg, r, d: true });
const workouts = Array.from({ length: 12 }, (_, i) => ({ id: 'w' + i, name: i % 2 ? 'Pull day' : 'Push day', start: now - (i * 3 + 1) * DAY, end: now - (i * 3 + 1) * DAY + 45 * 60000,
  ex: i % 2 ? [{ x: 'pullup', sets: [set(0, 8), set(0, 6)] }] : [{ x: 'bench', sets: [set(60, 8), set(62, 6)] }, { x: 'squat', sets: [set(80, 5)] }] }));
const state = {
  version: 2, setupDone: true, tourDone: true,
  quits: [{ id: 'weed', kind: 'weed', label: 'Cannabis', color: '#30D158', start: iso(now - 12 * DAY), monthly: 40 }, { id: 'nic', kind: 'nicotine', label: 'Vaping', color: '#3B9BFF', start: iso(now - 40 * DAY), monthly: 30 }],
  checkins: Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((i) => [key(now - i * DAY), { mood: [4, 5, 4, 3, 2, 4, 1][i], sleep: [4, 5, 4, 2, 1, 4, 2][i], weed: i, nic: 6 - i }])),
  cravings: [1, 2, 3, 5].map((d, j) => ({ id: 'c' + j, t: now - d * DAY, beaten: true, quitIds: ['weed'], triggers: [] })),
  wishlist: [{ id: 'x1', emoji: '', name: 'New trainers', price: 90 }, { id: 'x2', emoji: '', name: 'A weekend away', price: 350 }],
  fitness: { workouts, routines: [], custom: [], active: null, rest: 90 },
  bot: { v: 3, name: 'Renu', agreedAt: now - 5 * DAY, chat: [{ id: 'm1', role: 'me', text: 'Plan me a leg day', t: now - 60000 },
    { id: 'm2', role: 'bot', text: 'Here you go:', t: now - 50000, acts: [{ type: 'save_routine', name: 'Leg day', exercises: [{ id: 'squat', sets: 3, reps: '8-10' }] }] }],
    history: [{ id: 'h1', start: now - 2 * DAY, end: now - 2 * DAY, title: 'Sleep tips', chat: [{ id: 'a', role: 'me', text: 'Sleep tips?', t: now - 2 * DAY }] }] },
};
const session = { token: 'smoke', user: { id: 'smoke1', username: 'smoke', firstName: 'Sam', isAdmin: true } };

/* ---------- drive Chrome over the DevTools protocol ---------- */
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rs'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${DBG}`, `--user-data-dir=${dir}`, '--no-first-run', '--no-sandbox', '--window-size=390,844', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const problems = [];
let ws, seq = 0; const pend = new Map();
const send = (method, params = {}) => new Promise((ok) => { const id = ++seq; pend.set(id, ok); ws.send(JSON.stringify({ id, method, params })); });
const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }))?.result?.value;
const click = (sel, text) => ev(`(() => { const el = [...document.querySelectorAll(${JSON.stringify(sel)})].find((e) => ${text ? `e.textContent.includes(${JSON.stringify(text)})` : 'true'}); if (!el) return false; el.click(); return true; })()`);
const closeSheets = async () => { for (let i = 0; i < 3; i++) { if (!(await click('.sheet button, .sheet-bar button', 'Done')) && !(await click('.sheet button', 'Cancel')) && !(await click('.sheet button', 'Close'))) break; await sleep(500); } };
// SNAPSHOT=file.json: after each screen, record the computed style of every element (layout, spacing, colour, type;
// not the properties animations change). Comparing two snapshots shows whether a stylesheet change altered anything.
const SNAP = process.env.SNAPSHOT;
const snapshot = {};
const PROPS = ['display', 'position', 'width', 'height', 'margin', 'padding', 'gap', 'color', 'background-color', 'background-image', 'border', 'border-radius',
  'font-size', 'font-weight', 'line-height', 'letter-spacing', 'text-align', 'grid-template-columns', 'flex-direction', 'align-items', 'justify-content', 'overflow', 'z-index', 'visibility'];
const snap = async (name) => {
  if (!SNAP) return;
  snapshot[name] = await ev(`(() => { const P = ${JSON.stringify(PROPS)}; const out = []; let i = 0;
    for (const el of document.querySelectorAll('body *')) { if (el.closest('svg') && el.tagName !== 'svg') continue; const cs = getComputedStyle(el);
      out.push((i++) + ' ' + el.tagName.toLowerCase() + '.' + [...el.classList].join('.') + ' ' + P.map((p) => { let v = cs.getPropertyValue(p); if (p === 'width' || p === 'height') v = String(Math.round(parseFloat(v) || 0)); return v; }).join('|')); }
    return out; })()`);
};
const step = async (name, fn, expect) => {
  try {
    const ok = await fn();
    await sleep(900);
    await snap(name);
    const seen = expect ? await ev(`!!document.querySelector(${JSON.stringify(expect)})`) : true;
    if (ok === false || !seen) problems.push(`${name}: didn't open${expect ? ` (no ${expect})` : ''}`);
    else console.log('  ok', name);
  } catch (e) { problems.push(`${name}: ${e.message}`); }
};

const run = async () => {
  let list;
  for (let i = 0; i < 60; i++) { try { list = await (await fetch(`http://127.0.0.1:${DBG}/json`)).json(); if (list.some((t) => t.type === 'page')) break; } catch { /* starting */ } await sleep(250); }
  ws = new WebSocket(list.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); }
    if (d.method === 'Runtime.exceptionThrown') problems.push('page error: ' + String(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text).split('\n')[0]);
    if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') {
      const msg = d.params.args.map((a) => a.value || a.description || '').join(' ');
      // The real server isn't reachable from here (another origin): those failures are expected
      if (!/Failed to fetch|NetworkError|api\.renuvia\.app|ERR_|net::|offline|Load failed|CORS|Content Security Policy/i.test(msg)) problems.push('console error: ' + msg.slice(0, 200));
    }
  };
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `if (!sessionStorage.seeded) { sessionStorage.seeded = 1; localStorage.setItem('novum.session', ${JSON.stringify(JSON.stringify(session))}); localStorage.setItem('novum.v1:smoke1', ${JSON.stringify(JSON.stringify(state))}); }` });
  await send('Page.navigate', { url: `http://localhost:${PORT}/#home` });
  await sleep(4000);

  await step('Home', async () => true, '.checkin-card');
  await step('What it could buy', () => click('.wb-wish'), '.wl-hero'); await closeSheets();
  await step('Check-in', () => ev(`location.hash = '#checkin'`), '.ci-wd');
  await step('Renu', () => ev(`location.hash = '#bot'`), '.bot-compose');
  await step('Renu workout card', async () => true, '.bot-wo');
  await step('Renu Personality', () => click('.bot-aura'), '.role-grid'); await closeSheets();
  await step('Renu History', () => click('.bot-pages button', 'History'), '.bot-hist');
  await step('Fitness', () => ev(`location.hash = '#fitness'`), '.fx-hero');
  await step('Fitness Progress', () => click('button', 'Progress'), '.fpg'); await closeSheets();
  await step('Exercises', () => click('button', 'Exercises'), '.fx-ex-ic'); await closeSheets();
  await step('Goals & habits', () => click('button, .card', 'Goals & habits'), '.ny-mini'); await closeSheets();
  await step('Profile', () => ev(`location.hash = '#profile'`), '.jr-card');
  await step('Profile Progress', () => click('.prog-card'), '.prog-sheet'); await closeSheets();
  await step('Your journey', () => click('.jr-card'), '.sheet'); await closeSheets();
};

const timer = setTimeout(() => { problems.push('timed out'); finish(); }, 120000);
function finish() {
  clearTimeout(timer);
  try { ws?.close(); } catch { /* closed */ }
  chrome.kill(); srv.close();
  try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* Chrome may still hold files */ }
  if (SNAP) fs.writeFileSync(SNAP, JSON.stringify(snapshot));
  if (problems.length) { console.error(`\nSmoke test FAILED (${problems.length}):\n- ${[...new Set(problems)].join('\n- ')}`); process.exit(1); }
  console.log('\nSmoke test passed: every screen opened with no errors.');
  process.exit(0);
}
run().then(finish, (e) => { problems.push(e.message); finish(); });
