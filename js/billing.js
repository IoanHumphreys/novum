// Paid plans in the app (launch plan, Dec 2026). The server decides everything (billing.js there); this shows it.
//   7-day free trial, no card: everything, Renu 25 messages. Countdown on Home, a nudge from day 5.
//   Renuvia £6.49/month or £59.99/year: Renu 150 messages a billing period. Plus £9.99/£99.99: 400.
// Payment and cancelling happen on Stripe's own pages (Checkout, the customer portal). When a trial ends without a
// plan the app locks, except SOS, crisis numbers, downloading your data and deleting your account, which never lock.
// Nothing here shows until the server has paid plans on (the account's `access` is then 'trial' | 'active' | 'ended').
import { useState, useEffect, useRef } from '../vendor/preact-htm.js';
import * as A from './api.js';
import { html, haptic, Icon, openSheet, SheetBar, Group, Row, Segmented, toast, closeAllSheets } from './ui.js';
import * as S from './store.js';
import { BotAvatar } from './renu-core.js';
import { lineIcon } from './goal-icons.js';

// save / saved: yearly against 12 months (base £59.99 vs £77.88, Plus £99.99 vs £119.88)
export const PRICES = { base: { month: '£6.49', year: '£59.99', perMonth: '£5.00', save: '23%', saved: '£17.89' }, plus: { month: '£9.99', year: '£99.99', perMonth: '£8.33', save: '17%', saved: '£19.89' } };
export const PLAN_INFO = {
  base: { name: 'Renuvia', renu: 150 },
  plus: { name: 'Renuvia Plus', renu: 400 },
};
// What every plan includes, listed once under the cards
const INCLUDED = [
  ['ui:shield', 'Quit tracking & SOS'], ['ui:checkin', 'Daily check-ins'],
  ['dumbbell', 'Fitness & Nudges'], ['ui:users', 'Buddies & challenges'],
];

/* ---------- the server's view, shared by every screen ---------- */
let cache = null;
const listeners = new Set();
export const billingOn = () => { const a = A.getSession()?.user?.access; return !!a && a !== 'open'; };
export async function loadBilling() {
  if (!billingOn()) return null;
  try { cache = await A.call('GET', '/billing/status'); } catch { /* offline: keep what we had */ }
  listeners.forEach((f) => f(cache));
  return cache;
}
export function useBilling() {
  const [b, setB] = useState(cache);
  useEffect(() => { listeners.add(setB); if (!cache) loadBilling(); return () => listeners.delete(setB); }, []);
  return b;
}
const day = (ms) => new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
export const daysLeft = (ms) => Math.max(0, Math.ceil((ms - Date.now()) / 864e5));

// "142 of 200 this month" (or the trial's 25). Each monthly payment starts a fresh allowance; yearly is up to the allowance in any 30 days.
export function meterText(b) {
  if (!b?.renu) return '';
  const r = b.renu;
  if (b.state === 'trial') return `${r.used} of ${r.allowance} trial messages`;
  if (r.left === 0 && r.freesAt) return `All ${r.allowance} used · more from ${day(r.freesAt)}`;
  // (first 14 days: half the allowance, the full one opens after)
  if (r.fullFrom) return `${r.used} of ${r.allowance} · ${r.fullAllowance + (r.extra || 0)} from ${day(r.fullFrom)}`;
  return `${r.used} of ${r.allowance} ${b.interval === 'year' ? 'in the last 30 days' : 'this month'}${r.extra ? ` (${r.extra} from top-ups)` : ''}`;
}
export function Meter({ b }) {
  if (!b?.renu?.allowance) return null;
  const pct = Math.min(100, (b.renu.used / b.renu.allowance) * 100);
  return html`<div class=${`bill-meter ${pct >= 95 ? 'hi' : pct >= 80 ? 'warn' : ''}`}>
    <div class="bill-meter-h"><span>Renu</span><span>${meterText(b)}</span></div>
    <div class="bill-meter-bar" role="progressbar" aria-valuemin="0" aria-valuemax=${b.renu.allowance} aria-valuenow=${b.renu.used}><i style=${`width:${pct}%`}></i></div>
  </div>`;
}

// After each Renu reply: a heads-up at 80% and 95% of the allowance, once each per billing period (no surprise limits)
export async function checkRenuWarnings() {
  const b = await loadBilling();
  if (!b?.renu?.allowance) return;
  const pct = b.renu.used / b.renu.allowance;
  const level = pct >= 0.95 ? 95 : pct >= 0.8 ? 80 : 0;
  // (each warning at most once a calendar month: the allowance rolls, so there's no period to key it to)
  const key = `renuvia.renuWarn:${b.state}:${new Date().toISOString().slice(0, 7)}`;
  let shown = 0;
  try { shown = Number(localStorage.getItem(key) || 0); } catch { /* blocked */ }
  if (!level || shown >= level) return;
  try { localStorage.setItem(key, String(level)); } catch { /* blocked */ }
  toast(b.state === 'trial' ? `${b.renu.left} trial messages left with Renu` : `${b.renu.left} Renu messages left this month`, { ms: 6000 });
}

/* ---------- the Renu-led look shared by these screens ---------- */
// Renu's living face over a soft drifting aurora, with a title and a line under it
function RenuHero({ title, sub, size = 72, compact = false }) {
  return html`<div class=${`bill-hero ${compact ? 'compact' : ''}`}>
    <span class="bill-hero-aurora" aria-hidden="true"></span>
    <span class="bill-hero-face"><${BotAvatar} look=${S.getState().bot?.look} size=${size} alive /></span>
    ${title && html`<h2 class="bill-hero-t">${title}</h2>`}
    ${sub && html`<p class="bill-hero-s">${sub}</p>`}
  </div>`;
}
// Days left in the trial, as a ring (blue to violet; amber in the last two days)
function DaysRing({ left, total = 7, soon }) {
  const r = 19, c = 2 * Math.PI * r, f = Math.max(0.02, Math.min(1, left / total));
  return html`<svg class=${`bill-ring ${soon ? 'soon' : ''}`} viewBox="0 0 44 44" aria-hidden="true">
    <defs><linearGradient id="billRingG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5AC8FA" /><stop offset="1" stop-color="#A26BFF" /></linearGradient></defs>
    <circle cx="22" cy="22" r=${r} class="bg" />
    <circle cx="22" cy="22" r=${r} class="fg" stroke-dasharray=${`${(c * f).toFixed(1)} ${c.toFixed(1)}`} transform="rotate(-90 22 22)" />
    <text x="22" y="27">${left}</text>
  </svg>`;
}
const daysWord = (n) => `${n} ${n === 1 ? 'day' : 'days'}`;

/* ---------- choosing a plan ---------- */
// Opening Renu without a plan shows the plans once a day (closing it carries on to Renu). Paying members never see it.
export async function offerPlansOnce() {
  if (!billingOn()) return;
  const b = cache || await loadBilling();
  if (!b?.on || b.state === 'active') return;
  const today = new Date().toLocaleDateString('en-GB', { timeZone: 'Europe/London' });
  if (localStorage.getItem('renuOffer') === today) return;
  localStorage.setItem('renuOffer', today);
  openPricing();
}
// preset: { plan, interval } to open with that plan chosen (e.g. picked on the landing page before signing up)
export function openPricing(preset = null) { haptic(); openSheet((close) => html`<${Plans} close=${close} preset=${preset} />`, { tall: true }); }
// A plan picked on the landing page: offered once the new member is in the app (only where paid plans are on)
export async function offerWantedPlan() {
  let w = null;
  try { w = JSON.parse(localStorage.getItem('renuvia.wantPlan') || 'null'); localStorage.removeItem('renuvia.wantPlan'); } catch { /* private mode */ }
  if (!w || !['base', 'plus'].includes(w.plan) || !billingOn()) return;
  const b = cache || await loadBilling();
  if (!b?.on || b.state === 'active') return;
  openPricing({ plan: w.plan, interval: w.interval === 'year' ? 'year' : 'month' });
}
function Plans({ close, preset }) {
  const b = useBilling();
  const [interval, setInterval] = useState(preset?.interval || 'year');
  const [plan, setPlan] = useState(preset?.plan || 'base');
  const [busy, setBusy] = useState(false);
  const go = async () => {
    setBusy(true);
    try { await startCheckout('/billing/checkout', { plan, interval }, 'billing=done'); setBusy(false); }
    catch (e) { setBusy(false); if (e.data?.manage) { close(); openManage(); } else toast(e.message || 'Couldn’t open payment. Try again.'); }
  };
  const ended = b?.state === 'ended';
  const sub = b?.state === 'trial' ? `${daysWord(daysLeft(b.until))} left in your free trial. Choose now or later: you won’t lose anything either way.`
    : ended ? 'Everything you’ve tracked is safe and waiting for you.' : 'Everything in Renuvia, with Renu by your side.';
  return html`
    <${SheetBar} title="" right=${html`<button class="link b" onClick=${close}>Close</button>`} />
    <div class="sheet-body bill-plans">
      <${RenuHero} title=${ended ? 'Pick up where you left off' : 'Keep going with Renu'} sub=${sub} />
      <${Segmented} value=${interval} onChange=${(v) => { haptic(6); setInterval(v); }} options=${[{ value: 'month', label: 'Monthly' }, { value: 'year', label: 'Yearly' }]} />
      ${['base', 'plus'].map((p) => {
        const on = plan === p;
        const yearly = interval === 'year';
        return html`<button key=${p} class=${`card bill-plan ${on ? 'ai-card on' : 'glass'}`} aria-pressed=${on} onClick=${() => { haptic(6); setPlan(p); }}>
          <span class="bill-plan-top">
            <span class="bill-pick" aria-hidden="true">${on && Icon.check()}</span>
            <b>${PLAN_INFO[p].name}</b>
          </span>
          <span class="bill-amount"><b>${yearly ? PRICES[p].perMonth : PRICES[p].month}</b><small>/month</small></span>
          <span class="bill-sub">${yearly ? `${PRICES[p].year} billed once a year` : 'Billed monthly · cancel any time'}</span>
          ${yearly ? html`<span class="bill-save">You save ${PRICES[p].saved} a year</span>` : html`<span class="bill-save soft">Save ${PRICES[p].saved} a year with yearly</span>`}
          <span class="bill-renu">${lineIcon('sparkles')}<span><b>${PLAN_INFO[p].renu} Renu messages</b> a month</span></span>
        </button>`;
      })}
      <div class="bill-incl">
        <span class="bill-incl-h">Both plans include</span>
        <div class="bill-incl-grid">${INCLUDED.map(([ic, t]) => html`<span key=${t}>${lineIcon(ic)}${t}</span>`)}</div>
      </div>
      <p class="tiny muted center bill-fine">Your plan starts straight away and renews automatically. For the first 14 days, while you can cancel for a refund, Renu’s messages are half your plan’s; the full amount opens on day 15. Cancel any time in Profile → Subscription and keep it until the end of the period you’ve paid for. Prices include VAT where it applies.</p>
      <p class="tiny muted center"><button class="link sm" onClick=${() => import('./terms.js').then((m) => m.openTerms())}>Terms of Sale</button></p>
    </div>
    <div class="bill-foot">
      <button class="btn bill-cta bill-cta-2 block big" disabled=${busy} onClick=${go}>${busy ? html`<b>Opening Payment…</b>` : html`<b>Start ${PLAN_INFO[plan].name}${Icon.chevron()}</b>
        <small>${PRICES[plan][interval]} a ${interval === 'year' ? 'year' : 'month'} · cancel any time</small>`}</button>
      <p class="tiny muted center bill-secure">${Icon.lock()} Secure payment by Stripe</p>
    </div>`;
}

// Stripe's customer portal: change card, switch plan, see invoices, cancel. flow goes straight to one step:
// 'card' (update the card), 'cancel' (Stripe's cancel page; no offer to stay), 'yearly' (switch to yearly)
export async function openManage(flow) {
  haptic();
  try { const r = await A.call('POST', '/billing/portal', typeof flow === 'string' ? { flow } : {}); location.href = r.url; }
  catch (e) { toast(e.message || 'Couldn’t open your subscription. Try again.'); }
}
/* ---------- paying inside the app (Stripe's Embedded Checkout) ---------- */
// The server gives either a page to go to (Stripe's own) or what the sheet needs to show Stripe's form here. Stripe.js
// must come from Stripe itself (never bundled or copied), so it's loaded only when someone pays. Card details go
// straight from Stripe's frame to Stripe: Renuvia never sees them.
let stripeJs = null;
function loadStripeJs() {
  stripeJs ||= new Promise((ok, no) => {
    if (window.Stripe) { ok(window.Stripe); return; }
    const el = document.createElement('script');
    el.src = 'https://js.stripe.com/v3/';
    el.onload = () => (window.Stripe ? ok(window.Stripe) : no(new Error('load')));
    el.onerror = () => no(new Error('load'));
    document.head.appendChild(el);
  }).catch((e) => { stripeJs = null; throw e; });
  return stripeJs;
}
// done: where the app goes once paid ('billing=done' for a plan, 'billing=topup' for messages)
async function startCheckout(path, body, done) {
  const r = await A.call('POST', path, { ...body, embedded: true });
  if (r.url) { location.href = r.url; return; }
  openSheet((close) => html`<${PayForm} r=${r} close=${close} done=${done} />`, { tall: true });
}
function PayForm({ r, close, done, after }) {
  const box = useRef(null);
  const [err, setErr] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let co = null, gone = false;
    (async () => {
      try {
        const Stripe = await loadStripeJs();
        if (gone) return;
        const stripe = Stripe(r.publishableKey);
        co = await stripe.initEmbeddedCheckout({ fetchClientSecret: async () => r.clientSecret,
          onComplete: async () => { haptic(20); close(); if (done === 'billing=done') closeAllSheets(); if (after) await after(); if (done) setTimeout(() => { location.hash = done; }, 350); } });
        if (gone) { co.destroy(); return; }
        co.mount(box.current);
        setReady(true);
      } catch { if (!gone) setErr('Couldn’t load the payment form. Check your connection and try again.'); }
    })();
    return () => { gone = true; try { co?.destroy(); } catch { /* already gone */ } };
  }, []);
  return html`
    <${SheetBar} title="Payment" right=${html`<button class="link b" onClick=${close}>Close</button>`} />
    <div class="sheet-body bill-pay">
      ${err && html`<p class="auth-err center">${err}</p>`}
      ${!ready && !err && html`<p class="muted center bill-pay-wait">Loading secure payment…</p>`}
      <div class="bill-pay-form" ref=${box}></div>
      <p class="tiny muted center bill-secure">${Icon.lock()} Secure payment by Stripe. Renuvia never sees your card.</p>
    </div>`;
}

// A Renu top-up: 100 more messages for £2.49, paid once (paid plans only)
export const TOPUP_PRICE = '£2.49';
export async function buyTopup() {
  haptic();
  try { await startCheckout('/billing/topup', {}, 'billing=topup'); }
  catch (e) { if (e.data?.plans) openPricing(); else toast(e.message || 'Couldn’t open payment. Try again.'); }
}

/* ---------- Profile: Subscription ---------- */
export function SubscriptionRow() {
  const b = useBilling();
  if (!billingOn()) return null;
  const detail = !b ? '' : b.state === 'trial' ? `Trial · ${daysLeft(b.until)} ${daysLeft(b.until) === 1 ? 'day' : 'days'} left`
    : b.state === 'active' ? `${b.planName}${b.pastDue ? ' · card problem' : ''}` : 'Ended';
  return html`<${Row} icon=${Icon.star()} tint="#5AC8FA" title="Subscription" detail=${detail} chevron onClick=${openSubscription} />`;
}
export function openSubscription() { haptic(); openSheet((close) => html`<${Subscription} close=${close} />`, { tall: true }); }
function Subscription({ close }) {
  const b = useBilling();
  useEffect(() => { loadBilling(); }, []);
  const bar = html`<${SheetBar} title="" right=${html`<button class="link b" onClick=${close}>Done</button>`} />`;
  if (!b) return html`${bar}<div class="sheet-body"><${RenuHero} title="Subscription" compact size=${56} /><p class="muted center">Loading…</p></div>`;
  const title = b.state === 'trial' ? 'Free trial' : b.state === 'active' ? b.planName : 'No plan';
  const sub = b.state === 'trial' ? `${daysWord(daysLeft(b.until))} left · ends ${day(b.until)}`
    : b.state === 'active' ? `${b.interval === 'year' ? 'Yearly' : 'Monthly'} · ${b.cancelAtPeriodEnd ? 'ends' : 'renews'} ${b.until ? day(b.until) : '–'}`
      : 'Your trial has ended. Choose a plan to pick up where you left off.';
  return html`
    ${bar}
    <div class="sheet-body bill-sub-sheet">
      <${RenuHero} title=${title} sub=${sub} compact size=${56} />
      ${b.pastDue && html`<div class="card pad bill-alert"><p>Your last payment didn’t go through. Update your card to keep your plan.</p>
        <button class="btn btn-tinted sm" onClick=${openCard}>Update Card</button></div>`}
      ${b.pending && html`<div class="card pad bill-pending"><p>Switches to <b>${planLabel(b.pending.plan, b.pending.interval)}</b> on ${day(b.pending.at)}. You keep ${b.planName} until then.</p>
        <button class="link sm" onClick=${keepPlan}>Keep Current Plan</button></div>`}
      ${b.yearlyOffer && html`<${YearlyOffer} b=${b} />`}
      ${b.renu?.allowance > 0 && html`<div class="card glass pad bill-meter-card"><${Meter} b=${b} />
        <p class="tiny muted">${b.state === 'trial' ? 'Your trial includes 25 messages with Renu.' : b.renu.fullFrom ? `Half your plan’s messages for the first 14 days, while you can still cancel for a refund. Your full ${b.renu.fullAllowance} opens on ${day(b.renu.fullFrom)}.` : `${b.interval === 'year' ? `Up to ${b.renu.allowance} in any 30 days on yearly` : 'A fresh allowance each time your plan renews'}. Up to ${b.renu.dailyMax || 40} a day; builds and letters count as one each.`}</p></div>`}
      ${b.topup && html`<button class="card glass bill-topup tap" onClick=${buyTopup}>
        <span class="bill-topup-ic">${lineIcon('sparkles')}</span>
        <span class="row-main"><span class="row-title">100 more Renu messages</span><span class="row-sub">On top of your plan, for 30 days. Paid once, nothing renews.</span></span>
        <b class="bill-topup-p">${TOPUP_PRICE}</b></button>`}
      ${b.state === 'active'
        ? html`${b.cancelAtPeriodEnd && html`<div class="card pad bill-ending"><p>Your plan ends on <b>${b.until ? day(b.until) : 'the end of this period'}</b> and won’t renew.</p>
              <button class="btn bill-cta block" onClick=${resumePlan}>Resume Plan</button></div>`}
            <${Group}>
              <${Row} icon=${Icon.star()} tint="#5AC8FA" title="Change Plan" sub=${b.pending ? 'A switch is waiting for renewal' : 'Renuvia or Plus, monthly or yearly'} chevron onClick=${() => openChangePlan(b)} />
              <${Row} icon=${Icon.lock()} tint="#5AC8FA" title="Update Card" sub="Change the card your plan uses" chevron onClick=${openCard} />
              <${Row} icon=${Icon.doc()} tint="#5AC8FA" title="Receipts" chevron onClick=${openReceipts} />
            <//>
            ${b.refundable && html`<div class="bill-cancel"><button class="link sm" onClick=${openRefund}>Cancel and Get a Refund</button></div>
              <p class="tiny muted center">Within 14 days of subscribing you can cancel for a refund, less what you’ve used.</p>`}
            ${!b.cancelAtPeriodEnd && !b.refundable && html`<div class="bill-cancel"><button class="link sm" onClick=${() => openCancel(b)}>Cancel Plan</button></div>
              <p class="tiny muted center">You keep your plan until ${b.until ? day(b.until) : 'the end of the period'}.</p>`}
            <p class="tiny muted center"><button class="link sm" onClick=${() => openManage()}>More options on Stripe</button></p>`
        : html`<button class="btn bill-cta block big" onClick=${() => { close(); setTimeout(openPricing, 350); }}>Choose a Plan</button>`}
    </div>`;
}

/* ---------- managing the plan inside the app (server: routes/manage.js) ---------- */
const planLabel = (plan, interval) => `${PLAN_INFO[plan]?.name || plan} ${interval === 'year' ? 'yearly' : 'monthly'}`;
const priceLabel = (plan, interval) => `${PRICES[plan]?.[interval]} a ${interval === 'year' ? 'year' : 'month'}`;
const afterChange = async (msg) => { toast(msg, { ms: 6000 }); await A.refreshMe().catch(() => null); loadBilling(); };

// A new card: Stripe's own form in a sheet (setup mode: nothing is charged), then it becomes the plan's card
export async function openCard() {
  haptic();
  try {
    const r = await A.call('POST', '/billing/card', { embedded: true });
    if (r.url) { location.href = r.url; return; }
    openSheet((close) => html`<${PayForm} r=${r} close=${close} after=${async () => {
      try { const x = await A.call('POST', '/billing/card/apply', { sessionId: r.sessionId }); await afterChange(x.paid ? 'Card updated, and your payment went through.' : 'Card updated.'); }
      catch (e) { toast(e.message || 'Card saved. It can take a minute to show.'); }
    }} />`, { tall: true });
  } catch (e) { toast(e.message || 'Couldn’t open the card form. Try again.'); }
}
export async function resumePlan() {
  haptic();
  try { await A.call('POST', '/billing/resume', {}); await afterChange('Your plan will renew as normal.'); } catch (e) { toast(e.message); }
}
export async function keepPlan() {
  haptic();
  try { await A.call('POST', '/billing/change/keep', {}); await afterChange('You’re staying on your current plan.'); } catch (e) { toast(e.message); }
}

// Change Plan: pick one, see exactly what it costs today (or when it starts), confirm
export function openChangePlan(b, pick = null) { haptic(); openSheet((close) => html`<${ChangePlan} b=${b} pick=${pick} close=${close} />`, { tall: true }); }
function ChangePlan({ b, pick, close }) {
  const options = [['base', 'month'], ['base', 'year'], ['plus', 'month'], ['plus', 'year']].filter(([p, i]) => !(p === b.plan && i === b.interval));
  const [sel, setSel] = useState(pick);
  const [q, setQ] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const choose = async (plan, interval) => {
    haptic(6); setSel({ plan, interval }); setQ(null); setErr('');
    try { setQ(await A.call('GET', `/billing/change-quote?plan=${plan}&interval=${interval}`)); } catch (e) { setErr(e.message); }
  };
  useEffect(() => { if (pick) choose(pick.plan, pick.interval); }, []);
  const go = async () => {
    setBusy(true); setErr('');
    try {
      const r = await A.call('POST', '/billing/change', { plan: q.plan, interval: q.interval, expect: q.amountDue ?? null, prorationDate: q.prorationDate ?? null, confirm: true });
      close();
      await afterChange(r.now ? `You’re on ${r.name} now.` : `You’ll switch to ${r.name} on ${day(r.at)}.`);
    } catch (e) {
      setBusy(false);
      if (e.data?.quote) { setQ(e.data.quote); setErr(e.message); } else if (e.data?.card) { setErr(e.message); } else setErr(e.message);
    }
  };
  return html`
    <${SheetBar} title="Change plan" right=${html`<button class="link b" onClick=${close}>Close</button>`} />
    <div class="sheet-body">
      <${Group} header=${`You’re on ${planLabel(b.plan, b.interval)}`}>
        ${options.map(([p, i]) => html`<${Row} key=${p + i} title=${planLabel(p, i)} sub=${`${priceLabel(p, i)} · ${PLAN_INFO[p].renu} Renu messages a month`}
          detail=${sel?.plan === p && sel?.interval === i ? Icon.check() : ''} onClick=${() => choose(p, i)} />`)}
      <//>
      ${sel && !q && !err && html`<p class="muted center">Working out the price…</p>`}
      ${q && html`<div class="card glass pad bill-quote">
        ${q.now
          ? html`<span class="tile-k">Pay today</span><b>${gbp(q.amountDue)}</b>
              <span class="tile-u">${planLabel(q.plan, q.interval)} starts now. That’s ${priceLabel(q.plan, q.interval)}, less what’s left of your current plan. Then ${priceLabel(q.plan, q.interval)} from your next renewal.</span>`
          : html`<span class="tile-k">Starts on</span><b>${day(q.at)}</b>
              <span class="tile-u">Nothing to pay now. You keep ${planLabel(b.plan, b.interval)} until then, then it’s ${priceLabel(q.plan, q.interval)}.</span>`}
      </div>`}
      ${err && html`<p class="auth-err center">${err}</p>`}
      ${err && /card/i.test(err) && html`<button class="btn block bill-glass-btn" onClick=${() => { close(); setTimeout(openCard, 350); }}>Update Card</button>`}
      ${q && html`<button class="btn bill-cta block big" disabled=${busy} onClick=${go}>${busy ? 'Switching…' : q.now ? `Switch and Pay ${gbp(q.amountDue)}` : `Switch on ${day(q.at)}`}</button>
        <p class="tiny muted center">${q.now ? 'Paid with the card on your plan. A receipt goes to your email.' : 'You can change your mind any time before then.'}</p>`}
    </div>`;
}

// Cancel Plan (after the 14 days): why, then it stops renewing; the plan runs to the end of what's paid for
export function openCancel(b) { haptic(); openSheet((close) => html`<${CancelPlan} b=${b} close=${close} />`, { tall: true }); }
function CancelPlan({ b, close }) {
  const [reason, setReason] = useState(null);
  const [busy, setBusy] = useState(false);
  const go = async () => {
    setBusy(true);
    try { await A.call('POST', '/billing/cancel', { confirm: true, ...(reason ? { reason } : {}) }); close(); await afterChange(`Cancelled. You keep your plan until ${b.until ? day(b.until) : 'the end of the period'}.`); }
    catch (e) { setBusy(false); toast(e.message); }
  };
  return html`
    <${SheetBar} title="Cancel plan" right=${html`<button class="link b" onClick=${close}>Close</button>`} />
    <div class="sheet-body bill-refund">
      <p class="confirm-text">Your plan stops renewing. You keep everything, Renu included, until <b>${b.until ? day(b.until) : 'the end of the period'}</b>, and you can resume any time before then.</p>
      <${Group} header="Why are you leaving? (optional)">
        ${REASONS.map(([k, label]) => html`<${Row} key=${k} title=${label} detail=${reason === k ? Icon.check() : ''} onClick=${() => { haptic(6); setReason(reason === k ? null : k); }} />`)}
      <//>
      <button class="btn btn-danger block" disabled=${busy} onClick=${go}>${busy ? 'Cancelling…' : 'Cancel Plan'}</button>
    </div>`;
}

/* ---------- receipts: every payment (plans, renewals, top-ups), each with Stripe's receipt ---------- */
export function openReceipts() { haptic(); openSheet((close) => html`<${Receipts} close=${close} />`, { tall: true }); }
function Receipts({ close }) {
  const [list, setList] = useState(null);
  const [err, setErr] = useState('');
  useEffect(() => { A.call('GET', '/billing/receipts').then((r) => setList(r.receipts), (e) => setErr(e.message || 'Couldn’t load your receipts. Try again.')); }, []);
  const when = (t) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  return html`
    <${SheetBar} title="Receipts" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      ${err && html`<p class="auth-err center">${err}</p>`}
      ${!list && !err && html`<p class="muted center">Loading…</p>`}
      ${list && html`<${Group} footer="Each opens Stripe’s receipt, which you can download as a PDF. Prices include VAT where it applies.">
        ${list.length ? list.map((r, i) => html`<${Row} key=${i} title=${r.what} sub=${`${when(r.at)}${r.number ? ` · ${r.number}` : ''}`}
          detail=${gbp(r.amount)} chevron=${!!r.url} onClick=${r.url ? () => { haptic(); window.open(r.url, '_blank', 'noopener'); } : undefined} />`)
          : html`<${Row} sub="No payments yet." />`}
      <//>`}
    </div>`;
}

/* ---------- cancelling within 14 days for a refund (Terms of Sale: "Your right to cancel") ---------- */
const gbp = (p) => `£${(p / 100).toFixed(2)}`;
const pct = (x) => `${Math.round(x * 100)}%`;
// Why they're leaving (optional, one tap): goes to Stripe with the cancellation, and to Admin → Money
const REASONS = [['too_expensive', 'Too expensive'], ['unused', 'I didn’t use it enough'], ['low_quality', 'Renu wasn’t helpful enough'], ['missing_features', 'Missing something I need'], ['switched_service', 'Using something else'], ['other', 'Something else']];
export function openRefund() { haptic(); openSheet((close) => html`<${Refund} close=${close} />`, { tall: true }); }
function Refund({ close }) {
  const [q, setQ] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [reason, setReason] = useState(null);
  const load = async () => { setErr(''); try { setQ(await A.call('GET', '/billing/refund-quote')); } catch (e) { setErr(e.message || 'Couldn’t work out your refund. Try again.'); } };
  useEffect(() => { load(); }, []);
  const go = async () => {
    setBusy(true);
    try {
      const r = await A.call('POST', '/billing/refund', { confirm: true, amount: q.refund, ...(reason ? { reason } : {}) });
      haptic(20);
      close();
      toast(r.refunded ? `Refunded ${gbp(r.refunded)}. It reaches your card in 5 to 10 days.` : 'Your plan has been cancelled.', { ms: 7000 });
      await A.refreshMe().catch(() => null);
      loadBilling();
    } catch (e) { setBusy(false); if (e.data?.quote) { setQ(e.data.quote); toast(e.message); } else setErr(e.message); }
  };
  const bar = html`<${SheetBar} title="Cancel and refund" right=${html`<button class="link b" onClick=${close}>Close</button>`} />`;
  if (err) return html`${bar}<div class="sheet-body"><p class="auth-err center">${err}</p></div>`;
  if (!q) return html`${bar}<div class="sheet-body"><p class="muted center">Working it out…</p></div>`;
  if (!q.coolingOff) return html`${bar}<div class="sheet-body"><p class="center">The 14 days to cancel for a refund have passed. You can still cancel, which stops your plan renewing.</p>
    <button class="btn block bill-glass-btn" onClick=${() => { close(); openManage('cancel'); }}>Cancel Plan</button></div>`;
  const larger = Math.max(q.timeShare, q.renuShare);
  return html`
    ${bar}
    <div class="sheet-body bill-refund">
      <div class="card glass pad bill-refund-sum">
        <span class="tile-k">You’d get back</span>
        <b>${gbp(q.refund)}</b>
        <span class="tile-u">of the ${gbp(q.paid)} you paid</span>
      </div>
      <${Group} footer=${`We keep ${gbp(q.keep)}: the larger share of the time you’ve had or the Renu messages you’ve used (${pct(larger)}), as the Terms of Sale say.`}>
        <${Row} title="Time you’ve had" detail=${pct(q.timeShare)} sub=${`${q.daysUsed} of ${q.periodDays} days`} />
        <${Row} title="Renu messages used" detail=${pct(q.renuShare)} sub=${`${q.used} of ${q.allowance}`} />
      <//>
      <${Group} header="Why are you leaving? (optional)">
        ${REASONS.map(([k, label]) => html`<${Row} key=${k} title=${label} className="bill-reason" detail=${reason === k ? Icon.check() : ''} onClick=${() => { haptic(6); setReason(reason === k ? null : k); }} />`)}
      <//>
      <p class="tiny muted center">Your plan ends straight away and Renu’s messages stop. Everything you’ve tracked stays in your account. You can do this once; after that, refunds are by email.</p>
      <button class="btn btn-danger block" disabled=${busy} onClick=${go}>${busy ? 'Refunding…' : q.refund ? `Cancel and Refund ${gbp(q.refund)}` : 'Cancel Plan Now'}</button>
    </div>`;
}

/* ---------- switching monthly to yearly (offered after two paid months) ---------- */
function YearlyOffer({ b, onClose }) {
  const saved = PRICES[b.plan]?.saved;
  if (!saved) return null;
  return html`<div class="card glass bill-yearly">
    <span class="row-main"><span class="row-title">Switch to yearly, save ${saved}</span>
      <span class="row-sub">${b.planName} for ${PRICES[b.plan].year} a year instead of ${PRICES[b.plan].month} a month. Stripe credits what’s left of this month.</span></span>
    <div class="bill-yearly-b">
      <button class="btn btn-tinted sm" onClick=${() => openChangePlan(b, { plan: b.plan, interval: 'year' })}>Switch to Yearly</button>
      ${onClose && html`<button class="link sm" onClick=${onClose}>Not Now</button>`}
    </div>
  </div>`;
}

/* ---------- Home: the trial, a card problem, or the yearly offer ---------- */
const YEARLY_SEEN = 'renuvia.yearlyOffer';
export function TrialCard() {
  const b = useBilling();
  const [hidden, setHidden] = useState(() => { try { return !!localStorage.getItem(YEARLY_SEEN); } catch { return false; } });
  if (!billingOn() || !b) return null;
  if (b.state === 'active' && b.pastDue) {
    return html`<div class="card ai-card bill-trial soon">
      <span class="row-main"><span class="row-title">Your last payment didn’t go through</span><span class="row-sub">Update your card to keep your plan.</span></span>
      <button class="btn btn-tinted sm" onClick=${() => openManage('card')}>Update Card</button>
    </div>`;
  }
  if (b.state === 'active' && b.yearlyOffer && !hidden) {
    // Shown on Home until they switch or tap Not Now (it stays in Subscription after that)
    return html`<${YearlyOffer} b=${b} onClose=${() => { haptic(6); try { localStorage.setItem(YEARLY_SEEN, '1'); } catch { /* blocked */ } setHidden(true); }} />`;
  }
  if (b.state !== 'trial') return null;
  const left = daysLeft(b.until);
  const soon = left <= 2; // day 5 onwards: say so clearly, with what they've done so far
  const fresh = left >= 6; // the first two days: show what Renu can do
  const line = soon ? trialRecap(b) || 'Choose a plan to keep everything going.'
    : fresh ? 'Try asking Renu to build you a workout or talk you through a craving.' : meterText(b);
  return html`<div class=${`card ai-card bill-trial ${soon ? 'soon' : ''}`}>
    <button class="bill-trial-main tap" onClick=${fresh ? () => { haptic(); location.hash = '#bot'; } : openPricing}>
      <${DaysRing} left=${left} soon=${soon} />
      <span class="row-main"><span class="row-title">${left === 0 ? 'Free trial ends today' : `${daysWord(left)} left in your trial`}</span>
        <span class="row-sub">${line}</span></span>
      <span class="bill-trial-go">${fresh ? 'Try Renu' : 'Plans'} ${Icon.chevron()}</span>
    </button>
  </div>`;
}
// "In your trial: 4 check-ins, 3 cravings beaten, 2 workouts, 12 chats with Renu" (what they'd keep going with)
// What they did in the trial's 7 days (trialEnd: when it ends or ended). Renu's count is only known while it runs.
export function trialCounts(b, s = S.getState()) {
  const end = b?.trialEnd || (b?.state === 'trial' ? b.until : null);
  if (!end) return null;
  const from = end - 7 * 864e5;
  const fromDay = new Date(from).toISOString().slice(0, 10);
  return {
    checkins: Object.keys(s.checkins || {}).filter((k) => k >= fromDay).length,
    cravings: (s.cravings || []).filter((c) => c.t >= from && c.t <= end && c.beaten).length,
    workouts: (s.fitness?.workouts || []).filter((w) => (w.end || w.start) >= from && (w.end || w.start) <= end).length,
    renu: b.state === 'trial' ? b.renu?.used || 0 : 0,
  };
}
export function trialRecap(b, s = S.getState()) {
  const n = trialCounts(b, s);
  if (!n) return '';
  const parts = [
    n.checkins && `${n.checkins} check-in${n.checkins === 1 ? '' : 's'}`,
    n.cravings && `${n.cravings} craving${n.cravings === 1 ? '' : 's'} beaten`,
    n.workouts && `${n.workouts} workout${n.workouts === 1 ? '' : 's'}`,
    n.renu && `${n.renu} chat${n.renu === 1 ? '' : 's'} with Renu`,
  ].filter(Boolean);
  return parts.length ? `So far: ${parts.join(', ')}.` : '';
}

/* ---------- when the trial has ended with no plan ---------- */
// SOS, crisis numbers, your data and deleting your account never lock
const openSos = () => import('./sos.js').then((m) => m.openSos());
export function Locked({ user }) {
  const b = useBilling();
  return html`<div class="page bill-locked">
    <${RenuHero} size=${88} title=${b?.state === 'ended' && b?.plan ? 'Your plan has ended' : 'Your free trial has ended'}
      sub=${`Everything you’ve tracked is safe. Choose a plan and I’ll be right here${user?.firstName ? `, ${user.firstName}` : ''}.`} />
    <button class="btn bill-cta block big" onClick=${openPricing}>Choose a Plan</button>
    <p class="tiny muted center">From ${PRICES.base.perMonth} a month on the yearly plan. Cancel any time.</p>
    <${Group} header="Always free">
      <${Row} icon=${Icon.lifebuoy()} tint="#5AC8FA" title="Having a craving? SOS" chevron onClick=${openSos} />
      <${Row} icon=${Icon.phone()} tint="#FF453A" title="Need help now" detail="Crisis numbers" chevron onClick=${openCrisis} />
      <${Row} icon=${Icon.download()} tint="#8E8E93" title="Download my data" chevron onClick=${() => import('./tabs/me.js').then((m) => m.openData())} />
      <${Row} icon=${Icon.trash()} tint="#8E8E93" title="Delete my account" chevron onClick=${() => import('./tabs/me.js').then((m) => m.openDeleteAccount())} />
      <${Row} icon=${Icon.logout()} tint="#8E8E93" title="Log out" chevron onClick=${() => import('./tabs/me.js').then((m) => m.logOutEverywhereLocal())} />
    <//>
  </div>`;
}
export function openCrisis() {
  openSheet((close) => html`<${SheetBar} title="Need help now" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <${Group} footer="Free and confidential. In an emergency, always call 999.">
        <${Row} title="Emergency" detail="999" onClick=${() => { location.href = 'tel:999'; }} />
        <${Row} title="Samaritans (24/7)" detail="116 123" onClick=${() => { location.href = 'tel:116123'; }} />
        <${Row} title="NHS 111 (urgent advice)" detail="111" onClick=${() => { location.href = 'tel:111'; }} />
        <${Row} title="FRANK (drugs advice)" detail="0300 123 6600" onClick=${() => { location.href = 'tel:03001236600'; }} />
        <${Row} title="Shout (text, 24/7)" detail="Text SHOUT to 85258" onClick=${() => { location.href = 'sms:85258?body=SHOUT'; }} />
      <//>
    </div>`, { tall: true });
}
