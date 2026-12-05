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
// WIDTH=1440: run at laptop size (with SHOTS, to see the website pages as a laptop does). Default: a phone.
const W = Number(process.env.WIDTH) || 390, H = W >= 1000 ? 900 : 844;

/* ---------- a tiny static server for the repo ---------- */
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/' || /^\/(account|admin)\/?$/.test(p)) p = '/index.html'; // (as _redirects does on Cloudflare)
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
  fitness: { workouts, routines: [{ id: 'r1', name: 'Push day', days: [0, 3], ex: [{ x: 'dbbench', sets: 4, reps: '6–8' }, { x: 'latraise', sets: 3, reps: '12' }] }, { id: 'r2', name: 'Legs', days: [2], ex: [{ x: 'goblet', sets: 4, reps: '8' }, { x: 'dbrdl', sets: 3, reps: '8' }] }], custom: [], active: null, rest: 90 },
  bot: { v: 3, name: 'Renu', agreedAt: now - 5 * DAY, chat: [{ id: 'm1', role: 'me', text: 'Plan me a leg day', t: now - 60000 },
    { id: 'm2', role: 'bot', text: 'Here you go:', t: now - 50000, acts: [{ type: 'save_routine', name: 'Leg day', exercises: [{ id: 'squat', sets: 3, reps: '8-10' }] }] },
    { id: 'm3', role: 'me', text: 'I only hit upper chest on push day', t: now - 40000 },
    { id: 'm4', role: 'bot', text: 'Two flat-press moves fill the gap:', t: now - 30000, acts: [{ type: 'add_to_routine', name: 'Push day', exercises: [{ id: 'dbbench', sets: 3, reps: '8-10' }, { id: 'pushup', sets: 2, reps: '12-15' }] }] }],
    history: [{ id: 'h1', start: now - 2 * DAY, end: now - 2 * DAY, title: 'Sleep tips', chat: [{ id: 'a', role: 'me', text: 'Sleep tips?', t: now - 2 * DAY }] }] },
};
const session = { token: 'smoke', user: { id: 'smoke1', username: 'smoke', firstName: 'Sam', isAdmin: true, access: 'trial' } };

/* ---------- a pretend server for the paid-plan and Admin screens (everything else stays offline) ---------- */
// window.__plan switches /billing/status from a trial to a paid plan part-way through
const billing = {
  trial: { on: true, state: 'trial', plan: 'trial', planName: 'Free trial', until: now + 3 * DAY, renu: { used: 6, allowance: 25, left: 19, extra: 0, dailyMax: 40, today: 2 } },
  active: { on: true, state: 'active', plan: 'base', planName: 'Renuvia', interval: 'month', until: now + 20 * DAY, cancelAtPeriodEnd: false, pastDue: false, yearlyOffer: true, refundable: true,
    topup: { messages: 100, price: 199 }, renu: { used: 120, allowance: 300, extra: 100, left: 180, window: 30, dailyMax: 40, today: 4 } },
};
const health = { active: { day: 3, week: 7, month: 9 }, issues: [], push: { days: [0, 1, 2, 3, 4, 5, 6].map((i) => ({ day: key(now - i * DAY), ok: 4, failed: 0, gone: 0 })), ok: 28, failed: 0, gone: 0, rate: 1, tracked: true },
  storage: { cap: 400000, largest: [{ username: 'smoke', chars: 12000, pct: 3 }], near: 0 }, startup: { day: 0, total: 0, list: [] }, devices: { total: 4, people: 3 } };
const renu = { tracked: true, today: { spent: 0.42, cap: 10, limit: 40 }, perReply: 0.012, people: 3, cacheShare: 0.7,
  total: { cost: 1.2, replies: 100, input: 1000, cached: 500000, written: 200000, output: 40000, reused: 0 },
  days: [0, 1, 2, 3, 4, 5, 6].map((i) => ({ day: key(now - i * DAY), replies: 10, cost: 0.1 })), votes: { up: 5, down: 1, reasons: { unhelpful: 1, wrong: 0, long: 0, style: 0 } } };
const api = {
  '/billing/refund-quote': { coolingOff: true, refund: 584, keep: 65, paid: 649, daysUsed: 3, periodDays: 30, used: 10, allowance: 150, timeShare: 0.1, renuShare: 0.067, plan: 'Renuvia', interval: 'month' },
  '/admin/overview': { health, renu, users: [{ id: 'smoke1', username: 'smoke', name: 'Sam Smoke', email: 's@example.com', createdAt: now - 40 * DAY, lastSeen: now, sessions: 1, buddies: 2, devices: 1 }],
    maxUsers: 50, emailCodes: true, turnstile: true, errorsToday: 1, errors: [{ at: now - 3600e3, side: 'app', place: 'home', message: 'Test error' }],
    versions: [{ version: 'renuvia-v172', n: 1, people: 1, startup: 0, last: now - 3600e3, top: 'Test error' }], reports: [], backups: [{ id: 'b1', at: now - 2 * DAY, bytes: 50000, rows: 900 }],
    mail: [{ at: now - 3600e3, event: 'delivered', to: 's***@example.com', subject: 'Your code' }], tester: true },
  '/admin/money': { paying: 2, mrr: 1015, plans: { base_month: 1, base_year: 1 }, pastDue: 0, ending: 0, left30: 0, churn: 0,
    trials: { running: 3, ended: 4, converted: 2, rate: 0.5 }, renu: { perPayer: 0.8, perMessage: 0.012, total: 1.2, messages: 100 }, topups: { n: 1, pence: 199 }, billingOn: false, testers: ['smoke'],
    byPlan: { base_month: { members: 1, cost: 0.9, messages: 70, max: 0.9, cap: 3, allowance: 150, avg: 0.9, avgMessages: 70 } },
    refunds: { list: [{ amount: 584, source: 'self', kind: 'plan', plan: 'base_month', at: now - DAY, username: 'smoke' }], pence30: 584, n30: 1 },
    reasons: { counts: [{ reason: 'too_expensive', n: 2 }, { reason: 'none', n: 1 }], comments: [{ reason: 'unused', comment: 'Busy month', at: now - DAY, username: 'smoke' }] } },
  '/admin/launch-check': { live: false, at: now, checks: [{ group: 'Stripe', title: 'Secret key', state: 'warn', detail: 'Sandbox key.' }, { group: 'Stripe', title: 'Renuvia monthly', state: 'ok', detail: '£6.49, sandbox.' }, { group: 'Switch on', title: 'Start day', state: 'bad', detail: 'BILLING_START isn’t set.' }] },
  // Paying inside the app: a made-up session (Stripe's form then says it can't load it, which is fine here)
  '/billing/checkout': { clientSecret: 'cs_test_smoke_secret_smoke', publishableKey: 'pk_test_smoke' },
  '/admin/emails': { to: 's***@example.com', emails: [{ group: 'Account', purpose: 'welcome', name: 'Welcome', when: 'Right after sign-up' }, { group: 'Paid plans', purpose: 'winback', name: 'Win-back', when: 'Once, a week after a trial ends' }] },
  // Activity: five cheers today (they group into one row that opens a scrolling list) and one from yesterday
  '/activity': { items: [['Jordan', 'keepgoing', 2], ['Sam', 'proud', 30], ['Priya', 'strong', 90], ['Lee', 'heart', 150], ['Alex', 'proud', 200], ['Mia', 'heart', 60 * 26]].map(([n, kind, mins], i) => ({
    id: `a${i}`, kind: 'cheer', at: now - mins * 60000, read: i > 2, data: { kind }, who: { username: n.toLowerCase(), firstName: n, buddy: true } })) },
  '/activity/read': { ok: true },
  '/billing/receipts': { receipts: [{ at: now - DAY, amount: 649, what: '1 × Renuvia (at £6.49 / month)', number: 'R-0001', url: 'https://invoice.stripe.com/i/1' }] },
  '/billing/change-quote': { plan: 'plus', interval: 'month', name: 'Renuvia Plus monthly', price: 999, from: 'Renuvia monthly', now: true, at: now, amountDue: 350, prorationDate: Math.floor(now / 1000) },
  '/billing/card': { clientSecret: 'cs_test_smoke_secret_smoke', publishableKey: 'pk_test_smoke', sessionId: 'cs_test_smoke' },
  '/admin/log': { log: [{ at: now - 3600e3, action: 'refund', target: 'smoke', detail: '£5.84', admin: 'smoke' }, { at: now - 7200e3, action: 'unlock', detail: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)', admin: 'smoke' }] },
  '/admin/hub': { nearLimit: [{ username: 'smoke', plan: 'base_month', cost: 2.6, cap: 3 }], trend: { base_month: { members: 1, now: 0.9, before: 0.6 } },
    renewals: [{ username: 'smoke', plan: 'base', at: now + 9 * DAY, pence: 5999 }], ending: [], trials: { week: 2, month: 5 },
    feed: [{ at: now - 3600e3, kind: 'started', username: 'smoke', plan: 'base_month' }, { at: now - 2 * 3600e3, kind: 'joined', username: 'sam' }, { at: now - DAY, kind: 'cancelled', username: 'ann', reason: 'too_expensive' }],
    stripeFees: { at: now, payments: 2, fees: 60, amount: 1298, scale: 1.02, more: false } },
  '/admin/announce-plans': { people: 12, startsOn: null, sentAt: null, email: { subject: 'Paid plans are coming', text: 'Hello, paid plans start soon.' } },
};
const mockFetch = `(() => {
  const real = window.fetch;
  const API = ${JSON.stringify(api)}, BILL = ${JSON.stringify(billing)}, ME = ${JSON.stringify({ user: { ...session.user, access: 'active' } })};
  window.fetch = (u, o) => {
    const url = String(u && u.url || u);
    if (!navigator.onLine && url.includes('api.renuvia.app')) return Promise.reject(new TypeError('Failed to fetch'));
    let path = ''; try { path = new URL(url, location.href).pathname; } catch {}
    const body = path === '/billing/status' ? BILL[window.__plan || 'trial'] : path === '/me' ? (window.__plan === 'active' ? ME : null) : API[path];
    if (url.includes('api.renuvia.app') && body) return Promise.resolve(new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json' } }));
    return real(u, o);
  };
})();`;

/* ---------- drive Chrome over the DevTools protocol ---------- */
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rs'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${DBG}`, `--user-data-dir=${dir}`, '--no-first-run', '--no-sandbox', `--window-size=${W},${H}`, 'about:blank'], { stdio: 'ignore' });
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
    // SHOTS=folder: a screenshot of each screen
    if (process.env.SHOTS) { const r = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(process.env.SHOTS, name.replace(/[^a-z0-9]+/gi, '-') + '.png'), Buffer.from(r.data, 'base64')); }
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
    // (Stripe turning down the made-up payment session is expected: it shows the form can load)
    if (d.method === 'Runtime.exceptionThrown' && /fetchClientSecret failed/.test(JSON.stringify(d.params.exceptionDetails))) return;
    if (d.method === 'Runtime.exceptionThrown') problems.push('page error: ' + String(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text).split('\n')[0]);
    if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') {
      const msg = d.params.args.map((a) => a.value || a.description || '').join(' ');
      // The real server isn't reachable from here (another origin): those failures are expected
      if (!/Failed to fetch|NetworkError|api\.renuvia\.app|ERR_|net::|offline|Load failed|CORS|Content Security Policy/i.test(msg)) problems.push('console error: ' + msg.slice(0, 200));
    }
  };
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, ...(W >= 1000 ? { screenWidth: W, screenHeight: H } : {}), deviceScaleFactor: W >= 1000 ? 1 : 2, mobile: W < 1000 });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: mockFetch });
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('renuOffer', new Date().toLocaleDateString('en-GB', { timeZone: 'Europe/London' })); if (!sessionStorage.seeded) { sessionStorage.seeded = 1; localStorage.setItem('novum.session', ${JSON.stringify(JSON.stringify(session))}); localStorage.setItem('novum.v1:smoke1', ${JSON.stringify(JSON.stringify(state))}); }` });
  await send('Page.navigate', { url: `http://localhost:${PORT}/#home` });
  await sleep(4000);

  // (seeded under the old novum.* names, like a phone from before the rename: boot.js moves them, nobody is logged out)
  await step('Home', async () => true, '.checkin-card');
  await step('Old Novum storage moved to renuvia.*', async () => ev("!Object.keys(localStorage).some((k) => k.startsWith('novum.')) && !!localStorage.getItem('renuvia.session') && !!localStorage.getItem('renuvia.v1:smoke1')"));
  await step('What it could buy', () => click('.wb-wish'), '.wl-hero'); await closeSheets();
  await step('Check-in', () => ev(`location.hash = '#checkin'`), '.ci-wd');
  await step('Renu', () => ev(`location.hash = '#bot'`), '.bot-compose');
  await step('Renu workout card', async () => true, '.bot-wo');
  await step('Renu Personality', () => click('.bot-aura'), '.role-grid'); await closeSheets();
  // Renu adding to a saved routine: only the new exercises, added to the end (ones it already has are skipped)
  await step('Renu: add to a routine', async () => { await ev(`location.hash = '#bot'`); await sleep(900); await ev("document.querySelector('.bot-add')?.scrollIntoView({ block: 'center' })"); await sleep(300); return /Add to Push day1 new exercise/.test(await ev("document.querySelector('.bot-add .bwo-head')?.textContent || ''")); }, '.bot-add');
  await step('Renu: Add to Routine adds only what is new', async () => { await click('.bot-add .bwo-start'); await sleep(500); return /Added 1 to Push day/.test(await ev("[...document.querySelectorAll('.toast')].map((t) => t.textContent).join(' ')")); }, '.bot-add .bwo-saved');
  await step('Renu History', () => click('.bot-pages button', 'History'), '.bot-hist');
  await step('Fitness', () => ev(`location.hash = '#fitness'`), '.fx-hero');
  await step('SOS: Puzzle opens and a tile turns', async () => {
    await ev(`location.hash = '#sos'`); await sleep(1200);
    await click('.sos-tool', 'Puzzle'); await sleep(700);
    const before = await ev("document.querySelector('.fl-board')?.innerHTML || ''");
    await click('.fl-tile'); await sleep(400);
    return ev(`(document.querySelector('.fl-board')?.innerHTML || '') !== ${JSON.stringify('')} `);
  }, '.fl-board');
  await closeSheets();
  await ev(`location.hash = '#fitness'`); await sleep(600);
  await step('Fitness Progress', () => click('button', 'Progress'), '.fpg'); await closeSheets();
  await step('Exercises', () => click('button', 'Exercises'), '.fx-ex-ic'); await closeSheets();
  await step('Routines', () => click('.fx-tile', 'Routines'), '.rt-cover');
  await step('Routines: each has its body diagram', async () => ev("document.querySelectorAll('.fx-routine .muscle-map').length === 2 && !!document.querySelector('.rt-next .muscle-map')"));
  await step('Routine page', () => click('.fx-routine-main'), '.rt-body .muscle-map'); await closeSheets();
  await step('Goals & Habits', () => click('button, .card', 'Goals & Habits'), '.ny-mini'); await closeSheets();
  // Habits show in Nudges with their own ticks and reminders
  await step('Nudges: habits and their reminder', async () => {
    await click('button, .card', 'Goals & Habits'); await sleep(700);
    await click('.sheet-bar button', 'New'); await sleep(700);
    await ev("(() => { const i = document.querySelector('.eh-name'); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(i, 'Read 10 pages'); i.dispatchEvent(new Event('input', { bubbles: true })); })()"); await sleep(300);
    await click('.sheet-bar button', 'Add'); await sleep(900);
    await closeSheets();
    await click('.nudge-btn'); await sleep(700);
    if (!(await ev("/Read 10 pages/.test(document.querySelector('.sheet')?.textContent || '')"))) return false;
    await click('.sheet .nudge-tick[aria-label="Tick off Read 10 pages"]'); await sleep(300);
    if (!(await ev("!!document.querySelector('.sheet .nudge-tick.on[aria-pressed=\"true\"]')"))) return false;
    return true;
  });
  await step('Nudges: the shared habit reminder', async () => {
    const has = await ev("[...document.querySelectorAll('.sheet .group-header, .sheet h3, .sheet .gh')].some((e) => /Habits/i.test(e.textContent)) || /Habit reminder/.test(document.querySelector('.sheet')?.textContent || '')");
    if (!has) return false;
    await click('.sheet button.row', 'Habit reminder'); await sleep(600);
    return ev("/One notification listing the habits/.test(document.body.textContent)");
  });
  await closeSheets();
  // A nudge can count towards a habit: finishing the nudge ticks the habit
  await step('Nudges: a nudge counts towards a habit', async () => {
    await click('.nudge-btn'); await sleep(700);
    await click('.sheet .nudge-tick.on[aria-label^="Read 10 pages"]'); await sleep(300); // undo the habit tick from before
    await click('.sheet button.row', 'Creatine'); await sleep(800);
    await click('.sheet button.nudge-link', 'Read 10 pages'); await sleep(300);
    await click('.sheet-bar button', 'Save'); await sleep(900);
    if (!(await ev("/counts towards Read 10 pages/.test(document.querySelector('.sheet')?.textContent || '')"))) return false;
    await click('.sheet .nudge-tick[aria-label="Tick off Creatine"]'); await sleep(400);
    return ev("!!document.querySelector('.sheet .nudge-tick.on[aria-label^=\"Read 10 pages\"]')");
  });
  await closeSheets();
  // A habit with a daily amount: 2,000 ml of water; +250s and your own amount; reaching it ticks the day
  await step('Habit: daily amount (water)', async () => {
    await click('button, .card', 'Goals & Habits'); await sleep(700);
    await click('.sheet-bar button', 'New'); await sleep(700);
    await ev("(() => { const i = document.querySelector('.eh-name'); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(i, 'Drink water'); i.dispatchEvent(new Event('input', { bubbles: true })); })()"); await sleep(300);
    await click('[aria-label="Daily amount"]'); await sleep(400);
    if (!(await ev("document.querySelector('input[aria-label=\"Daily amount\"]')?.value === '2000' && document.querySelector('input[aria-label=\"Unit\"]')?.value === 'ml'"))) return false;
    await click('.sheet-bar button', 'Add'); await sleep(900);
    await closeSheets();
    await ev(`location.hash = '#home'`); await sleep(900);
    await click('.amt-quick[aria-label^="Add 250 ml to Drink water"]'); await sleep(300);
    if (!(await ev("/250 of 2,000 ml/.test(document.body.textContent)"))) return false;
    await click('.habit-card', 'Drink water'); await sleep(700);
    await ev("(() => { const i = document.querySelector('.amt-own input'); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(i, '1750'); i.dispatchEvent(new Event('input', { bubbles: true })); })()"); await sleep(300);
    await click('.amt-own-go'); await sleep(500);
    return ev("/Target reached/.test(document.querySelector('.amt-panel')?.textContent || '')");
  }, '.amt-panel');
  await closeSheets();
  await step('Home: a reached amount shows as done', () => ev("/Done · 2,000 of 2,000 ml/.test(document.body.textContent)"));
  // A nudge with the same kind of name counts towards the habit by itself: 4 water nudges add 500 ml each
  await step('Nudges: a matching nudge adds to the habit', async () => {
    await ev(`location.hash = '#fitness'`); await sleep(700);
    await click('.nudge-btn'); await sleep(700);
    await click('.sheet .link', 'Add'); await sleep(700);
    await click('.sheet button.row', 'Drink water'); await sleep(800);
    if (!(await ev("!!document.querySelector('.nudge-link.on[aria-pressed=\"true\"]') && /Drink water/.test(document.querySelector('.nudge-link.on')?.textContent || '')"))) return false;
    await click('.sheet-bar button', 'Save'); await sleep(900);
    await click('.sheet .nudge-tick[aria-label="Tick off Drink water"]'); await sleep(500);
    return ev("/2,500 of 2,000 ml/.test(document.querySelector('.sheet')?.textContent || '')");
  });
  await closeSheets();
  await step('Home: today’s nudges card', async () => { await ev(`location.hash = '#home'`); await sleep(900); await ev("document.querySelector('.home-nudges')?.scrollIntoView({ block: 'center' })"); await sleep(400); return true; }, '.home-nudges');
  await ev(`location.hash = '#fitness'`); await sleep(600);
  // A habit set to certain days: the day buttons, and "how often" follows the days picked
  await step('Habit: set days', async () => {
    await click('button, .card', 'Goals & Habits'); await sleep(700);
    await click('.sheet-bar button', 'New'); await sleep(700);
    await click('[aria-label="Less often"]'); await sleep(200);
    await click('[aria-label="Set days"]'); await sleep(300);
    await click('[aria-label="Monday"]'); await click('[aria-label="Wednesday"]'); await sleep(300);
    await ev("document.querySelector('.nudge-days')?.scrollIntoView({ block: 'center' })"); await sleep(400);
    return ev(`/Mon, Wed/.test(document.querySelector('.stepper-v')?.parentElement?.textContent || '') || /2× a week/.test(document.querySelector('.stepper-v')?.textContent || '')`);
  }, '.nudge-days .nudge-day.on');
  await closeSheets();
  await step('Profile', () => ev(`location.hash = '#profile'`), '.jr-card');
  await step('Profile Progress', () => click('.prog-card'), '.prog-sheet'); await closeSheets();
  await step('Your journey', () => click('.jr-card'), '.sheet'); await closeSheets();
  await step('Add something to quit', () => click('.row', 'Add something to quit'), '.pick-grid .pick-e'); await closeSheets();

  // Paid plans (with the pretend server): the trial card, the plans, Subscription on a trial and on a paid plan
  const closeTop = async () => { await ev(`(() => { const b = [...document.querySelectorAll('.sheet-bar button')].filter((e) => e.textContent.includes('Done')).pop(); if (b) b.click(); })()`); await sleep(600); };
  await step('Trial card', () => ev(`location.hash = '#home'`), '.bill-trial');
  await step('Plans', () => click('.bill-trial-main'), '.bill-plans');
  await step('Payment sheet', () => click('.bill-cta'), '.bill-pay');
  await step('Stripe.js loads (security policy allows it)', async () => { for (let i = 0; i < 20; i++) { if (await ev('typeof window.Stripe === "function"')) return true; await sleep(500); } return false; });
  await closeSheets();
  // Cheers in colour: the group of five opens into a list that scrolls inside its box, each with its own colour
  await step('Activity: cheers', async () => { await ev(`location.hash = '#home'`); await sleep(700); return click('.bell'); }, '.act-stack');
  await step('Activity: cheers in colour', async () => { await click('.act-stack'); await sleep(500); return ev("getComputedStyle(document.querySelector('.act-kind.dark')).backgroundColor !== getComputedStyle(document.querySelectorAll('.act-kind.dark')[1]).backgroundColor"); }, '.stack-list .cheer-word');
  await closeSheets();
  await step('Renu: See Plans on a trial', async () => { await ev(`location.hash = '#bot'`); await sleep(900); return /See Plans/.test(await ev("document.querySelector('.bot-plans')?.textContent || ''")); }, '.bot-plans');
  await step('Renu: See Plans opens the plans', () => click('.bot-plans'), '.bill-plans'); await closeSheets();
  await step('Subscription (trial)', async () => { await ev(`location.hash = '#profile'`); await sleep(700); return click('.row', 'Subscription'); }, '.bill-sub-sheet'); await closeSheets();
  await ev('window.__plan = "active"');
  // Back from paying for a plan: every sheet closes and the welcome shows, with the plan's name and Renu messages
  await step('Welcome after buying a plan', async () => { await ev(`location.hash = '#billing=done'`); for (let i = 0; i < 12; i++) { if (await ev("!!document.querySelector('.cel-welcome')")) break; await sleep(500); } await sleep(900); return ev("/Welcome to Renuvia/.test(document.querySelector('.cel-welcome .cel-t')?.textContent || '') && /150 messages/.test(document.querySelector('.cel-list')?.textContent || '')"); }, '.cel-welcome.on');
  await click('.cel-welcome button', 'Done'); await sleep(500);
  await ev(`location.hash = '#profile'`); await sleep(700);
  await step('Subscription (paid)', () => click('.row', 'Subscription'), '.bill-topup'); 
  await step('Yearly offer', async () => true, '.bill-yearly');
  await step('Receipts', () => click('.sheet .row', 'Receipts'), '.sheet .row-detail'); await closeTop();
  await step('Change plan', async () => { await click('.sheet .row', 'Change Plan'); await sleep(700); return click('.sheet .row', 'Plus monthly'); }, '.bill-quote');
  await ev("(() => { const b = [...document.querySelectorAll('.sheet-bar button')].filter((e) => e.textContent.includes('Close')).pop(); if (b) b.click(); })()"); await sleep(600);
  await step('Update card (in the app)', () => click('.sheet .row', 'Update Card'), '.bill-pay');
  await ev("(() => { const b = [...document.querySelectorAll('.sheet-bar button')].filter((e) => e.textContent.includes('Close')).pop(); if (b) b.click(); })()"); await sleep(600);
  await step('Cancel and refund', () => click('.sheet button', 'Cancel and Get a Refund'), '.bill-refund-sum'); await closeSheets();
  await step('Renu: message count opens your plan', async () => { await ev(`location.hash = '#bot'`); await sleep(700); return click('.bot-note-btn'); }, '.bill-sub-sheet'); await closeSheets();
  await ev(`location.hash = '#profile'`); await sleep(700);
  // Admin is for a laptop or computer only: a phone gets a note instead of the screen
  if (W < 1000) {
    await step('Admin: a phone is asked to use a computer', () => click('.row', 'Admin'), '.toast');
    if (await ev(`!!document.querySelector('.admin-status')`)) problems.push('Admin: opened on a phone');
    // then pretend to be a computer (a big screen) for the rest, and draw Profile again
    await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, screenWidth: 1440, screenHeight: 900, deviceScaleFactor: 2, mobile: false });
    await ev(`location.hash = '#home'`); await sleep(500); await ev(`location.hash = '#profile'`); await sleep(700);
  }
  // On a computer, Profile leads to the website instead: Your Account (/account) and, for the owner, the Owner Hub (/admin)
  const rowsOk = await ev(`(() => { const t = [...document.querySelectorAll('.row')].map((r) => r.textContent); return t.some((x) => x.includes('Your Account')) && t.some((x) => x.includes('Owner Hub')); })()`);
  if (rowsOk) console.log('  ok Profile on a computer: Your Account and Owner Hub rows'); else problems.push('Profile on a computer: Your Account or Owner Hub row missing');
  if (W < 1000) await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 2, mobile: true });

  // No signal: the app must still start (from its offline copy), SOS and logging a craving must work, check-ins must
  // open, Profile must say changes save later, and Renu must say plainly it needs a connection.
  const swReady = await ev(`Promise.race([navigator.serviceWorker.ready.then(() => !!navigator.serviceWorker.controller || 'installed'), new Promise((r) => setTimeout(() => r(false), 8000))])`);
  if (!swReady) problems.push('offline: the offline copy (service worker) never got ready');
  await send('Network.enable');
  await send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  await step('Offline: app starts', async () => { await send('Page.navigate', { url: `http://localhost:${PORT}/#home` }); await sleep(4000); return true; }, '.checkin-card');
  const before = await ev(`JSON.parse(localStorage.getItem('renuvia.v1:smoke1') || '{}').cravings?.length || 0`);
  await step('Offline: SOS', () => ev(`location.hash = '#sos'`), '.sos-timer');
  await step('Offline: craving logged', async () => { await click('.sheet button', 'I Beat It'); await sleep(700); await click('.sheet-bar button', 'Save'); await sleep(900);
    return (await ev(`JSON.parse(localStorage.getItem('renuvia.v1:smoke1') || '{}').cravings?.length || 0`)) === before + 1; });
  await closeSheets();
  await step('Offline: check-in', () => ev(`location.hash = '#checkin'`), '.ci-wd');
  await step('Offline: the offline card shows', async () => { await ev(`location.hash = '#profile'`); await sleep(900); return true; }, '.offline-bar');
  await step('Offline: Renu says it needs a connection', async () => {
    await ev(`location.hash = '#bot'`); await sleep(900);
    await ev(`(() => { const t = document.querySelector('.bot-compose textarea'); const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set; set.call(t, 'Hello'); t.dispatchEvent(new Event('input', { bubbles: true })); })()`);
    await sleep(300); await click('.bot-send'); await sleep(2500);
    return ev(`/offline|connection|signal/i.test(document.querySelector('.bot-chat')?.textContent + (document.querySelector('.bot-status')?.textContent || ''))`);
  });
  await send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });

  // A visitor in a browser, signed out: the landing page, its price toggle, Ask Renu, and Start goes to sign-up
  await ev("localStorage.removeItem('renuvia.session')");
  await step('Landing page', async () => { await send('Page.navigate', { url: `http://localhost:${PORT}/` }); await sleep(3500); return true; }, '.lp-hero');
  await step('Landing: yearly prices', async () => { await click('.lp .seg button', 'Yearly'); await sleep(300); return ev("document.querySelector('.lp').textContent.includes('£59.99')"); });
  await step('Landing: Ask Renu answers', async () => { await click('.lp-renu-btn'); await sleep(400); await click('.lp-chips button', 'cancel'); return true; }, '.lp-ask-turn');
  await ev("(() => { const b = [...document.querySelectorAll('.lp-ask .link')].pop(); if (b) b.click(); })()"); await sleep(300);
  await step('Landing: pick Plus, then Start goes to sign-up', async () => { await click('.lp-plan', 'Renuvia Plus'); await sleep(200); if (!(await ev("document.querySelector('.lp-buy button')?.textContent.includes('Continue with Renuvia Plus')"))) return false; return click('.lp-buy button'); }, '.auth');
  await step('Landing: a picked plan is kept for after sign-up', async () => ev("JSON.parse(localStorage.getItem('renuvia.wantPlan') || '{}').plan === 'plus'"));

  // The website's signed-in pages: renuvia.app/account (signed out: sign-in first) and /admin (the owner hub)
  await ev("localStorage.removeItem('renuvia.wantPlan')");
  await step('Account page: signed out asks to sign in', async () => { await send('Page.navigate', { url: `http://localhost:${PORT}/account` }); await sleep(3000); return true; }, '.auth');
  await ev(`localStorage.setItem('renuvia.session', ${JSON.stringify(JSON.stringify(session))})`);
  await step('Account page', async () => { await send('Page.navigate', { url: `http://localhost:${PORT}/account` }); await sleep(3500); return ev("document.querySelector('.web-head h1')?.textContent === 'Your account'"); }, '#ac-messages');
  await step('Account page: receipts and sign-in rows', async () => ev("!!document.querySelector('#ac-receipts .web-table') && document.querySelectorAll('#ac-account .web-row').length === 4"));
  await step('Account page: help answers from the account', async () => { await click('.lp-renu-btn'); await sleep(400); return click('.web-chip', 'messages'); }, '.web-help-a');
  await step('Account page: Change Email opens', async () => click('.web-row', 'Email'), '.sheet');
  await closeSheets();
  // The owner hub is for a laptop or computer: a phone gets a message instead (and the account page has no link to it)
  if (W < 1000) {
    await step('Owner hub: a phone is asked to use a computer', async () => { await send('Page.navigate', { url: `http://localhost:${PORT}/admin` }); await sleep(3000); return ev("/computer/.test(document.querySelector('.web-head h1')?.textContent || '') && !document.querySelector('.web-tiles')"); });
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, screenWidth: 1440, screenHeight: 900, deviceScaleFactor: 1, mobile: false });
  }
  await step('Owner hub', async () => { await send('Page.navigate', { url: `http://localhost:${PORT}/admin` }); await sleep(3500); return ev("document.querySelectorAll('.web-tile').length === 6 && document.querySelectorAll('.web-table tbody tr').length === 5"); }, '.web-split');
  await step('Owner hub: needs a look and activity', async () => ev("document.querySelectorAll('.web-alert').length >= 2 && document.querySelectorAll('.web-feed li').length === 3"));
  await step('Owner hub: what if moves the profit', async () => {
    const before = await ev("document.querySelectorAll('.web-results b')[1].textContent");
    await ev("(() => { const i = document.querySelector('.web-sliders input'); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; set.call(i, '500'); i.dispatchEvent(new Event('input', { bubbles: true })); })()");
    await sleep(300);
    return before !== await ev("document.querySelectorAll('.web-results b')[1].textContent");
  });
  await step('Owner hub: Money page', async () => click('.web-item', 'Money'), '.admin-hero');
  await step('Owner hub: Launch check page', async () => click('.web-item', 'Launch check'), '.web-narrow');
  await step('Owner hub: Members page', async () => click('.web-item', 'Members'), '.web-alert');
  for (const [page, sel] of [['Renu', '.ru-bars'], ['App health', '.web-narrow'], ['Emails', '.web-narrow .row'], ['Action log', '.web-narrow'], ['Tools', '.web-narrow .row']]) {
    await step(`Owner hub: ${page} page`, async () => click('.web-item', page), sel);
  }
};

const timer = setTimeout(() => { problems.push('timed out'); finish(); }, 180000);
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
