// renuvia.app/admin: the owner hub. The Admin screens from the app, as pages with a side menu, plus an Overview built for
// a laptop: headline figures, profit per plan, where each £1 goes, what needs a look, "what if" sliders, what's coming
// up and what's happened. Everything is worked out from real data (server: /admin/money and /admin/hub); nothing here
// changes prices or contacts anyone. Admin needs the emailed code first, as in the app.
import { useState, useEffect } from '../vendor/preact-htm.js';
import { html, haptic, Icon, Skeleton, Toggle } from './ui.js';
import * as A from './api.js';
import { WebShell, useWebsite, webSignOut, onComputer } from './web.js';
import { Unlock, Money, Health, People, Reports, Errors, Emails, EmailPreviews, AdminLog, LaunchCheck, Announce, RefundCalc, Backups, RenuUsage, resetTest, PLAN_NAME, usd } from './admin.js';

const KEYS = ['base_month', 'base_year', 'plus_month', 'plus_year'];
const PENCE = { base: { month: 649, year: 5999 }, plus: { month: 999, year: 9999 } };
const TOPUP_PENCE = 249;
const UK_FEE = (p) => p * 0.015 + 20; // Stripe's standard UK card fee per payment, in pence (scaled to the real fees when there are some)
// Until there's real use to go on: messages a member sends a month, by plan
const GUESS_MSGS = { base_month: 90, base_year: 85, plus_month: 200, plus_year: 185 };
const GUESS_MIX = { base_month: 0.45, base_year: 0.225, plus_month: 0.225, plus_year: 0.1 };
const REASON = { too_expensive: 'too expensive', unused: 'didn’t use it enough', low_quality: 'Renu not helpful enough', missing_features: 'missing something', switched_service: 'using something else', other: 'something else', payment_failed: 'card kept failing', none: 'didn’t say' };
const gbp = (p) => (p == null ? '–' : `£${(p / 100).toFixed(2)}`);
const big = (p) => (p == null ? '–' : `£${Math.round(p / 100).toLocaleString('en-GB')}`);
const pct = (x) => (x == null || !isFinite(x) ? '–' : `${Math.round(x * 100)}%`);
const ago = (t) => { const m = Math.round((Date.now() - t) / 60e3); return m < 60 ? `${Math.max(1, m)} min ago` : m < 1440 ? `${Math.round(m / 60)} hr ago` : m < 2880 ? 'Yesterday' : `${Math.round(m / 1440)} days ago`; };
const longDay = (ms) => new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const [planOf, intervalOf] = [(k) => k.split('_')[0], (k) => k.split('_')[1]];

const PAGES = [
  { id: 'overview', label: 'Overview', icon: Icon.home() },
  { id: 'members', label: 'Members', icon: Icon.users() },
  { id: 'money', label: 'Money', icon: Icon.pound() },
  { id: 'renu', label: 'Renu', icon: Icon.sparkle() },
  { id: 'health', label: 'App health', icon: Icon.pulse() },
  { id: 'emails', label: 'Emails', icon: Icon.mail() },
  { id: 'log', label: 'Action log', icon: Icon.shield() },
  { id: 'launch', label: 'Launch check', icon: Icon.checks() },
  { id: 'tools', label: 'Tools', icon: Icon.cloud() },
];

export function Hub() {
  useWebsite('Owner hub · Renuvia');
  const user = A.getSession()?.user || {};
  const first = PAGES.some((p) => p.id === location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
  const [page, setPage] = useState(first);
  const [d, setD] = useState(null); // /admin/overview
  const [m, setM] = useState(null); // /admin/money
  const [h, setH] = useState(null); // /admin/hub
  const [locked, setLocked] = useState(false);
  const [err, setErr] = useState('');
  const load = async () => {
    setErr('');
    try {
      const [o, mo, hu] = await Promise.all([A.adminOverview(), A.call('GET', '/admin/money'), A.call('GET', '/admin/hub')]);
      setD(o); setM(mo); setH(hu); setLocked(false);
    } catch (e) { if (e.data?.adminCode) setLocked(true); else setErr(e.message || 'Couldn’t load the hub. Try again.'); }
  };
  const computer = onComputer();
  useEffect(() => { if (user.isAdmin && computer) load(); }, []);
  const pick = (id) => { setPage(id); history.replaceState(null, '', `#${id}`); window.scrollTo(0, 0); };
  const links = [{ label: 'Your Account', href: '/account' }, { label: 'Open the App', href: '/' }, { label: 'Sign Out', onClick: webSignOut }];
  if (!user.isAdmin) {
    return html`<${WebShell} brand="Renuvia" items=${[]} links=${links}><header class="web-head"><h1>Owner hub</h1>
      <p>This page is for Renuvia’s owner. Your own account is at <a href="/account">renuvia.app/account</a>.</p></header><//>`;
  }
  if (!computer) {
    return html`<${WebShell} brand="Owner hub" items=${[]} links=${links}><header class="web-head"><h1>Open this on a computer</h1>
      <p>The owner hub is made for a laptop or computer, so it doesn’t open on phones or iPads. Go to <b>renuvia.app/admin</b> on your laptop.</p></header><//>`;
  }
  const title = PAGES.find((p) => p.id === page)?.label;
  let body;
  if (locked) body = html`<div class="web-narrow card web-card"><${Unlock} onDone=${load} /></div>`;
  else if (err) body = html`<div class="web-narrow"><p class="auth-err">${err}</p><button type="button" class="btn btn-primary web-btn" onClick=${load}>Try Again</button></div>`;
  else if (!d || !m || !h) body = html`<div class="web-narrow"><${Skeleton} rows=${6} /></div>`;
  else if (page === 'overview') body = html`<${Overview} d=${d} m=${m} h=${h} />`;
  else {
    const narrow = (x) => html`<div class="web-narrow admin">${x}</div>`;
    body = narrow({
      members: html`<${NearLimit} list=${h.nearLimit} full /><${People} users=${d.users} /><${Reports} list=${d.reports || []} />`,
      money: html`<${Money} m=${m} />`,
      renu: d.renu ? html`<${RenuUsage} r=${d.renu} />` : html`<p class="web-muted">Nothing yet.</p>`,
      health: html`<${Health} h=${d.health} /><${Errors} versions=${d.versions || []} errors=${d.errors || []} />`,
      emails: html`<${Emails} mail=${d.mail} /><${EmailPreviews} />`,
      log: html`<${AdminLog} />`,
      launch: html`<${LaunchCheck} />`,
      tools: html`<${Announce} close=${() => {}} /><${RefundCalc} /><${Backups} list=${d.backups || []} />
        ${d.tester && html`<button type="button" class="btn web-btn web-btn-soft" onClick=${resetTest}>Start My Billing Test Again</button>`}`,
    }[page]);
  }
  return html`<${WebShell} brand="Owner hub" items=${PAGES} current=${page} pick=${pick} links=${links}>
    <header class="web-head spread">
      <div><h1>${title}</h1>${page === 'overview' && html`<p>Worked out from your real members, payments and Renu use. Estimates say so.</p>`}</div>
      ${!locked && html`<button type="button" class="btn web-btn web-btn-soft" onClick=${() => { haptic(); setD(null); load(); }}>Refresh</button>`}
    </header>
    ${body}
  <//>`;
}

/* ---------- the money model: profit per member each month, from the plan prices, Stripe, VAT and Renu ---------- */
// One plan's figures each month, in pence. renuUsd: Renu's cost per member a month in dollars (null: no data yet).
function planMonth(k, { scale = 1, vat = false, renuUsd = null, rate = 1.3, price = null } = {}) {
  const yearly = intervalOf(k) === 'year';
  const pay = price ?? PENCE[planOf(k)][intervalOf(k)];
  const month = yearly ? pay / 12 : pay;
  const stripe = (UK_FEE(pay) * scale) / (yearly ? 12 : 1);
  const tax = vat ? month / 6 : 0;
  const renu = renuUsd == null ? null : (renuUsd * 100) / rate;
  return { month, stripe, tax, renu, profit: month - stripe - tax - (renu || 0) };
}
const useVat = () => {
  const [on, set] = useState(() => { try { return localStorage.getItem('renuvia.hub.vat') === '1'; } catch { return false; } });
  return [on, (v) => { set(v); try { localStorage.setItem('renuvia.hub.vat', v ? '1' : '0'); } catch { /* private mode */ } }];
};

function Overview({ d, m, h }) {
  const [vat, setVat] = useVat();
  const scale = h.stripeFees?.payments ? h.stripeFees.scale : 1;
  const perMsg = m.renu?.perMessage; // dollars a message, everyone, 30 days
  const rows = KEYS.map((k) => {
    const n = m.plans[k] || 0;
    const f = planMonth(k, { scale, vat, renuUsd: m.byPlan?.[k] ? m.byPlan[k].avg : null });
    return { k, n, ...f, total: n * f.profit };
  });
  const top = { month: TOPUP_PENCE, stripe: UK_FEE(TOPUP_PENCE) * scale, tax: vat ? TOPUP_PENCE / 6 : 0, renu: perMsg == null ? null : (perMsg * 100 * 100) / 1.3 };
  top.profit = top.month - top.stripe - top.tax - (top.renu || 0);
  const sold = m.topups?.n || 0;
  // Where each pound goes, across everyone paying (and top-ups)
  const sum = (f) => rows.reduce((a, r) => a + r.n * (r[f] || 0), 0) + sold * (top[f] || 0);
  const rev = sum('month');
  const split = rev ? [['Profit', sum('profit'), 'p'], ['Renu', sum('renu'), 'r'], ['Stripe', sum('stripe'), 's'], ['VAT', sum('tax'), 'v']] : null;
  const base = (m.plans.base_month || 0) + (m.plans.base_year || 0);
  const t = m.trials;
  return html`<div class="web-stack">
    <div class="web-tiles">
      <${Tile} label="Monthly revenue" value=${big(m.mrr)} note="Yearly plans as a twelfth" />
      <${Tile} label="Members paying" value=${m.paying} note=${`${base} Renuvia · ${m.paying - base} Plus`} />
      <${Tile} label="In free trial" value=${t ? t.running : '–'} note=${h.trials ? `${h.trials.week} end this week` : 'Once paid plans start'} />
      <${Tile} label="Trials that pay" value=${pct(t?.rate)} note=${t ? `${t.converted} of ${t.ended} ended trials` : 'Once paid plans start'} />
      <${Tile} label="Left this month" value=${m.left30} note=${`${pct(m.churn)} of members`} />
      <${Tile} label="Average per member" value=${m.paying ? gbp(m.mrr / m.paying) : '–'} note="A month" />
    </div>

    <section class="card web-card" aria-labelledby="h-profit">
      <div class="web-card-h spread"><h2 id="h-profit">Profit per plan</h2><span class="web-switch"><span class="web-muted" aria-hidden="true">Take off VAT</span><${Toggle} on=${vat} onChange=${setVat} label="Take off VAT" /></span></div>
      <p class="web-muted small">Per member, each month (yearly plans spread over 12). Stripe: ${h.stripeFees?.payments ? `scaled to your real fees, ${gbp(h.stripeFees.fees)} on ${h.stripeFees.payments} payments in 30 days` : 'the standard UK card fee, 1.5% + 20p, until there are real payments'}. Renu: what each plan’s members actually cost in the last 30 days, at $1.30 to £1.</p>
      <div class="web-table-box"><table class="web-table">
        <thead><tr><th>Plan</th><th class="num">Price</th><th class="num">VAT</th><th class="num">Stripe</th><th class="num">Renu</th><th class="num">Profit each</th><th class="num">Members</th><th class="num">Profit a month</th></tr></thead>
        <tbody>
          ${rows.map((r) => html`<tr key=${r.k}><td>${PLAN_NAME[r.k]}</td><td class="num">${gbp(r.month)}</td><td class="num">${gbp(r.tax)}</td><td class="num">${gbp(r.stripe)}</td>
            <td class="num">${r.renu == null ? '–' : gbp(r.renu)}</td><td class="num b">${gbp(r.profit)}</td><td class="num">${r.n}</td><td class="num b">${big(r.total)}</td></tr>`)}
          <tr><td>Top-up (100 messages)</td><td class="num">${gbp(top.month)}</td><td class="num">${gbp(top.tax)}</td><td class="num">${gbp(top.stripe)}</td><td class="num">${top.renu == null ? '–' : gbp(top.renu)}</td>
            <td class="num b">${gbp(top.profit)}</td><td class="num">${sold} sold</td><td class="num b">${big(sold * top.profit)}</td></tr>
        </tbody>
      </table></div>
      <p class="web-muted small">${vat ? 'VAT is taken off as a sixth of each price (20% included).' : 'VAT is £0 while you aren’t VAT-registered. Switch on Take off VAT once you are.'} “–” means no use to go on yet: the profit leaves Renu out.</p>
    </section>

    <div class="web-grid2">
      <section class="card web-card" aria-labelledby="h-pound">
        <h2 id="h-pound">Where each £1 goes</h2>
        ${split ? html`
          <div class="web-split" role="img" aria-label=${`Of each pound: ${split.map(([l, v]) => `${Math.round((v / rev) * 100)}p ${l}`).join(', ')}`}>
            ${split.filter(([, v]) => v > 0).map(([l, v, c]) => html`<i key=${l} class=${c} style=${`flex:${v}`}></i>`)}</div>
          <dl class="web-split-l">${split.map(([l, v, c]) => html`<div key=${l}><dt><i class=${c}></i>${l}</dt><dd>${Math.round((v / rev) * 100)}p</dd></div>`)}</dl>`
          : html`<p class="web-muted">Shows once someone’s paying.</p>`}
      </section>
      <${NeedsLook} m=${m} h=${h} />
    </div>

    <${WhatIf} m=${m} vat=${vat} scale=${scale} />

    <div class="web-grid2">
      <${ComingUp} m=${m} h=${h} />
      <section class="card web-card" aria-labelledby="h-feed">
        <h2 id="h-feed">Activity</h2>
        ${h.feed.length ? html`<ul class="web-feed">${h.feed.map((f, i) => html`<li key=${i}><span>${feedText(f)}</span><span class="web-muted">${ago(f.at)}</span></li>`)}</ul>`
          : html`<p class="web-muted">Nothing in the last two weeks.</p>`}
      </section>
    </div>
  </div>`;
}

const Tile = ({ label, value, note }) => html`<div class="card web-tile"><span>${label}</span><b>${value}</b><small>${note}</small></div>`;

const who = (u) => (u ? `@${u}` : 'A deleted account');
function feedText(f) {
  if (f.kind === 'joined') return `New sign-up: ${who(f.username)}`;
  if (f.kind === 'started') return `${who(f.username)} started ${PLAN_NAME[f.plan] || 'a plan'}`;
  if (f.kind === 'failed') return `${who(f.username)}’s payment failed`;
  if (f.kind === 'cancelled') return `${who(f.username)} cancelled: ${REASON[f.reason] || f.reason}`;
  if (f.kind === 'refund') return `${who(f.username)} was refunded ${gbp(f.pence)}`;
  if (f.kind === 'topup') return `${who(f.username)} bought 100 more messages`;
  return f.kind;
}

// Members close to their hidden Renu limit (the cost cap behind their messages)
function NearLimit({ list, full = false }) {
  const show = full ? list : list.slice(0, 4);
  if (full && !list.length) return html`<section class="card web-card"><h2>Near their Renu limit</h2><p class="web-muted">Nobody is close to their limit.</p></section>`;
  return show.map((n, i) => html`<div key=${`n${i}`} class="web-alert"><i class="warn"></i><div>
    <b>${who(n.username)} is near their hidden Renu limit</b>
    <span>${usd(n.cost)} of $${n.cap.toFixed(2)} in 30 days on ${n.plan === 'trial' ? 'the free trial' : PLAN_NAME[n.plan]}.${n.plan.startsWith('base') ? ' They may want Plus.' : ''}</span></div></div>`);
}

function NeedsLook({ m, h }) {
  const falling = Object.entries(h.trend || {}).filter(([, t]) => t.before > 0 && t.now > t.before * 1.1);
  const any = h.nearLimit.length || falling.length || m.pastDue;
  return html`<section class="card web-card" aria-labelledby="h-look">
    <h2 id="h-look">Needs a look</h2>
    ${!any && html`<p class="web-muted">Nothing needs a look.</p>`}
    ${m.pastDue > 0 && html`<div class="web-alert"><i class="warn"></i><div><b>${m.pastDue} ${m.pastDue === 1 ? 'payment' : 'payments'} failed</b><span>Stripe is retrying. They got the card-problem notice.</span></div></div>`}
    <${NearLimit} list=${h.nearLimit} />
    ${h.nearLimit.length > 4 && html`<p class="web-muted small">And ${h.nearLimit.length - 4} more under Members.</p>`}
    ${falling.map(([k, t]) => html`<div key=${k} class="web-alert"><i></i><div><b>Profit per ${PLAN_NAME[k]} member is falling</b>
      <span>Renu cost per member went from ${usd(t.before)} to ${usd(t.now)} a month.</span></div></div>`)}
  </section>`;
}

// What if: change members, prices, Renu's cost and the exchange rate, and see revenue and profit a month
function WhatIf({ m, vat, scale }) {
  const real = m.paying > 0;
  const start = { members: real ? m.paying : 100, base: 649, plus: 999, cents: m.renu?.perMessage ? Math.round(m.renu.perMessage * 10000) / 100 : 1.24, rate: 1.3 };
  const [s, setS] = useState(start);
  const mix = Object.fromEntries(KEYS.map((k) => [k, real ? (m.plans[k] || 0) / m.paying : GUESS_MIX[k]]));
  const msgs = Object.fromEntries(KEYS.map((k) => [k, m.byPlan?.[k]?.avgMessages || GUESS_MSGS[k]]));
  const calc = (x) => KEYS.reduce((a, k) => {
    const n = x.members * mix[k];
    const price = k === 'base_month' ? x.base : k === 'plus_month' ? x.plus : null;
    const f = planMonth(k, { scale, vat, renuUsd: (msgs[k] * x.cents) / 100, rate: x.rate, price });
    return { rev: a.rev + n * f.month, profit: a.profit + n * f.profit };
  }, { rev: 0, profit: 0 });
  const now = calc(start), w = calc(s);
  const diff = w.profit - now.profit;
  const set = (k) => (e) => setS({ ...s, [k]: Number(e.target.value) });
  const sliders = [
    ['members', 'Members', 10, 3000, 10, String(Math.round(s.members))],
    ['base', 'Renuvia monthly price', 299, 1499, 50, gbp(s.base)],
    ['plus', 'Plus monthly price', 499, 1999, 50, gbp(s.plus)],
    ['cents', 'Renu cost per message', 0.2, 4, 0.02, `${s.cents.toFixed(2)}¢`],
    ['rate', 'Dollars per £1', 1.1, 1.5, 0.01, `$${s.rate.toFixed(2)}`],
  ];
  return html`<section class="card web-card" aria-labelledby="h-whatif">
    <div class="web-card-h spread"><h2 id="h-whatif">What if</h2><button type="button" class="link" onClick=${() => { haptic(); setS(start); }}>Reset</button></div>
    <p class="web-muted small">${real ? 'Starts from today: your members, their mix of plans and how much they use Renu.' : 'An estimate: 100 members in a typical mix of plans, until people are paying.'} Yearly prices stay as they are.</p>
    <div class="web-sliders">${sliders.map(([k, label, min, max, step, shown]) => html`<label key=${k}>
      <span><span class="web-muted">${label}</span><b>${shown}</b></span>
      <input type="range" min=${min} max=${max} step=${step} value=${s[k]} onInput=${set(k)} /></label>`)}</div>
    <div class="web-results">
      <div><span>Revenue a month</span><b>${big(w.rev)}</b></div>
      <div><span>Profit a month</span><b>${big(w.profit)}</b></div>
      <div><span>Against today</span><b>${diff >= 0 ? '+' : '−'}${big(Math.abs(diff))}</b></div>
    </div>
  </section>`;
}

function ComingUp({ m, h }) {
  const value = (k) => (intervalOf(k) === 'year' ? PENCE[planOf(k)].year / 12 : PENCE[planOf(k)].month);
  const losing = h.ending.reduce((a, x) => a + (PENCE[planOf(x.plan)] ? value(x.plan) : 0), 0);
  const avg = m.paying ? m.mrr / m.paying : 0;
  const fromTrials = h.trials && m.trials?.rate != null ? h.trials.month * m.trials.rate * avg : 0;
  const renewSum = h.renewals.reduce((a, x) => a + x.pence, 0);
  return html`<section class="card web-card" aria-labelledby="h-soon">
    <h2 id="h-soon">Coming up</h2>
    <dl class="web-dl wide">
      <dt>Expected next month</dt><dd>${big(m.mrr - losing + fromTrials)}</dd>
      <dt>Trials ending this week</dt><dd>${h.trials ? h.trials.week : '–'}</dd>
      <dt>Yearly renewals in 30 days</dt><dd>${h.renewals.length}${h.renewals.length ? ` · ${gbp(renewSum)}` : ''}</dd>
      <dt>Plans set to end</dt><dd>${h.ending.length}</dd>
    </dl>
    ${h.renewals.length > 0 && html`<p class="web-muted small">Renewing: ${h.renewals.slice(0, 6).map((x) => `${who(x.username)} on ${longDay(x.at)}`).join(', ')}${h.renewals.length > 6 ? '…' : ''}</p>`}
    <p class="web-muted small">Forecast: this month’s members, less plans set to end, plus trials ending in 30 days at your trial-to-paid rate. An estimate.</p>
  </section>`;
}
