// Paid plans in the app (launch plan, Dec 2026). The server decides everything (billing.js there); this shows it.
//   7-day free trial, no card: everything, Renu 25 messages. Countdown on Home, a nudge from day 5.
//   Renuvia £5.99/month or £49.99/year: Renu 200 messages a billing period. Plus £9.99/£89.99: 500.
// Payment and cancelling happen on Stripe's own pages (Checkout, the customer portal). When a trial ends without a
// plan the app locks, except SOS, crisis numbers, downloading your data and deleting your account, which never lock.
// Nothing here shows until the server has paid plans on (the account's `access` is then 'trial' | 'active' | 'ended').
import { useState, useEffect } from '../vendor/preact-htm.js';
import * as A from './api.js';
import { html, haptic, Icon, openSheet, SheetBar, Group, Row, Segmented, toast } from './ui.js';

// save: yearly against 12 months (base £49.99 vs £71.88, Plus £89.99 vs £119.88)
export const PRICES = { base: { month: '£5.99', year: '£49.99', perMonth: '£4.17', save: '30%' }, plus: { month: '£9.99', year: '£89.99', perMonth: '£7.50', save: '25%' } };
const PLAN_INFO = {
  base: { name: 'Renuvia', renu: 200, blurb: 'Everything in Renuvia, with Renu for everyday support.' },
  plus: { name: 'Renuvia Plus', renu: 500, blurb: 'For people who talk to Renu most days.' },
};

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

// "142 of 200 this month · resets 1 Jan" (or the trial's 25)
export function meterText(b) {
  if (!b?.renu) return '';
  const r = b.renu;
  return b.state === 'trial' ? `${r.used} of ${r.allowance} trial messages` : `${r.used} of ${r.allowance} this month${r.resetsAt ? ` · resets ${day(r.resetsAt)}` : ''}`;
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
  const key = `renuvia.renuWarn:${b.state}:${b.renu.resetsAt || b.until || ''}`;
  let shown = 0;
  try { shown = Number(localStorage.getItem(key) || 0); } catch { /* blocked */ }
  if (!level || shown >= level) return;
  try { localStorage.setItem(key, String(level)); } catch { /* blocked */ }
  toast(b.state === 'trial' ? `${b.renu.left} trial messages left with Renu` : `${b.renu.left} Renu messages left this month${b.renu.resetsAt ? ` (resets ${day(b.renu.resetsAt)})` : ''}`, { ms: 6000 });
}

/* ---------- choosing a plan ---------- */
export function openPricing() { haptic(); openSheet((close) => html`<${Plans} close=${close} />`, { tall: true }); }
function Plans({ close }) {
  const b = useBilling();
  const [interval, setInterval] = useState('year');
  const [plan, setPlan] = useState('base');
  const [busy, setBusy] = useState(false);
  const go = async () => {
    setBusy(true);
    try { const r = await A.call('POST', '/billing/checkout', { plan, interval }); location.href = r.url; }
    catch (e) { setBusy(false); if (e.data?.manage) { close(); openManage(); } else toast(e.message || 'Couldn’t open payment. Try again.'); }
  };
  return html`
    <${SheetBar} title="Choose a plan" right=${html`<button class="link b" onClick=${close}>Close</button>`} />
    <div class="sheet-body bill-plans">
      ${b?.state === 'trial' && html`<p class="muted center sheet-intro">Your free trial has ${daysLeft(b.until)} ${daysLeft(b.until) === 1 ? 'day' : 'days'} left. Pick a plan now or when it ends: you won’t lose anything either way.</p>`}
      ${b?.state === 'ended' && html`<p class="muted center sheet-intro">Your free trial has ended. Everything you’ve tracked is still here, waiting for you.</p>`}
      <${Segmented} value=${interval} onChange=${(v) => { haptic(6); setInterval(v); }} options=${[{ value: 'month', label: 'Monthly' }, { value: 'year', label: 'Yearly' }]} />
      ${['base', 'plus'].map((p) => html`<button key=${p} class=${`card bill-plan ${plan === p ? 'on' : ''}`} aria-pressed=${plan === p} onClick=${() => { haptic(6); setPlan(p); }}>
        <span class="bill-plan-top"><b>${PLAN_INFO[p].name}</b><span class="bill-price">${PRICES[p][interval]}<small>/${interval === 'year' ? 'year' : 'month'}</small></span></span>
        ${interval === 'year' && html`<span class="bill-sub">${PRICES[p].perMonth} a month, billed yearly · save ${PRICES[p].save}</span>`}
        <span class="bill-blurb">${PLAN_INFO[p].blurb}</span>
        <span class="bill-feat">${Icon.check()} Every feature: tracking, check-ins, SOS, Fitness, Nudges, buddies</span>
        <span class="bill-feat">${Icon.check()} Renu: ${PLAN_INFO[p].renu} messages a month (up to 40 a day)</span>
      </button>`)}
      <button class="btn btn-primary block big" disabled=${busy} onClick=${go}>${busy ? 'Opening Payment…' : 'Continue to Payment'}</button>
      <p class="tiny muted center">Payment is handled by Stripe. Your plan starts straight away and renews automatically; cancel any time in Profile → Subscription, and you keep it until the end of the period you’ve paid for. Prices include VAT where it applies.</p>
      <p class="tiny muted center"><button class="link sm" onClick=${() => import('./terms.js').then((m) => m.openTerms())}>Terms of Sale</button></p>
    </div>`;
}

// Stripe's customer portal: change card, switch plan, see invoices, cancel
export async function openManage() {
  haptic();
  try { const r = await A.call('POST', '/billing/portal', {}); location.href = r.url; }
  catch (e) { toast(e.message || 'Couldn’t open your subscription. Try again.'); }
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
  if (!b) return html`<${SheetBar} title="Subscription" right=${html`<button class="link b" onClick=${close}>Done</button>`} /><div class="sheet-body"><p class="muted center">Loading…</p></div>`;
  const lines = b.state === 'trial' ? [['Plan', 'Free trial'], ['Ends', `${day(b.until)} (${daysLeft(b.until)} ${daysLeft(b.until) === 1 ? 'day' : 'days'} left)`]]
    : b.state === 'active' ? [['Plan', `${b.planName}, ${b.interval === 'year' ? 'yearly' : 'monthly'}`], [b.cancelAtPeriodEnd ? 'Ends' : 'Renews', b.until ? day(b.until) : '–']]
      : [['Plan', 'None (trial ended)']];
  return html`
    <${SheetBar} title="Subscription" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      ${b.pastDue && html`<div class="card pad bill-alert">Your last payment didn’t go through. Update your card in Manage Subscription to keep your plan.</div>`}
      <${Group}>${lines.map(([k, v]) => html`<${Row} key=${k} title=${k} detail=${v} />`)}<//>
      <div class="card pad"><${Meter} b=${b} /></div>
      ${b.state === 'active'
        ? html`<button class="btn btn-tinted block" onClick=${openManage}>Manage Subscription</button>
            <p class="tiny muted center">Change your card or plan, see receipts, or cancel. Cancelling keeps your plan until ${b.until ? day(b.until) : 'the end of the period'}.</p>`
        : html`<button class="btn btn-primary block" onClick=${() => { close(); setTimeout(openPricing, 350); }}>Choose a Plan</button>`}
    </div>`;
}

/* ---------- Home: the trial countdown ---------- */
export function TrialCard() {
  const b = useBilling();
  if (!billingOn() || b?.state !== 'trial') return null;
  const left = daysLeft(b.until);
  const soon = left <= 2; // day 5 onwards: say so clearly, once a day is plenty
  return html`<button class=${`card bill-trial tap ${soon ? 'soon' : ''}`} onClick=${openPricing}>
    <span class="row-main"><span class="row-title">${left === 0 ? 'Free trial ends today' : `Free trial · ${left} ${left === 1 ? 'day' : 'days'} left`}</span>
      <span class="row-sub">${soon ? 'Pick a plan to keep everything going. Your data stays either way.' : meterText(b)}</span></span>
    <span class="btn btn-tinted sm">See Plans</span>
  </button>`;
}

/* ---------- when the trial has ended with no plan ---------- */
// SOS, crisis numbers, your data and deleting your account never lock
const openSos = () => import('./sos.js').then((m) => m.openSos());
export function Locked({ user }) {
  const b = useBilling();
  return html`<div class="page bill-locked">
    <div class="bill-locked-top">
      <img src="icons/icon-192-v5.png" alt="" width="64" height="64" />
      <h1>${b?.state === 'ended' && b?.plan ? 'Your plan has ended' : 'Your free trial has ended'}</h1>
      <p class="muted">Everything you’ve tracked is safe. Choose a plan to pick up where you left off${user?.firstName ? `, ${user.firstName}` : ''}.</p>
      <button class="btn btn-primary block big" onClick=${openPricing}>Choose a Plan</button>
      <p class="tiny muted">From ${PRICES.base.perMonth} a month on the yearly plan. Cancel any time.</p>
    </div>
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
