// renuvia.app/account: the member portal. Messages with Renu, the plan (change, card, cancel, resume), receipts, and
// sign-in and privacy, all on one page with a side menu. Every button opens the same screens as the app (billing.js,
// tabs/me.js), so there's one way of doing each thing. The help panel answers account questions from the member's own
// details straight away, without asking Renu (no cost, nothing counted against their messages).
import { useState, useEffect } from '../vendor/preact-htm.js';
import { html, haptic, Icon } from './ui.js';
import * as A from './api.js';
import { BotAvatar } from './renu-core.js';
import { WebShell, useWebsite, webSignOut, onComputer } from './web.js';
import { useBilling, loadBilling, billingOn, daysLeft, buyTopup, openPricing, openChangePlan, openCard, openCancel, openRefund, resumePlan, keepPlan, PRICES, PLAN_INFO, TOPUP_PRICE } from './billing.js';
import { openChangeEmail, openPassword, openSessions, openDeleteAccount } from './tabs/me.js';

const longDay = (ms) => new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const shortDay = (ms) => new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
const gbp = (p) => `£${(p / 100).toFixed(2)}`;
const SECTIONS = [
  { id: 'messages', label: 'Messages with Renu', icon: Icon.sparkle() },
  { id: 'plan', label: 'Plan and billing', icon: Icon.star() },
  { id: 'receipts', label: 'Receipts', icon: Icon.doc() },
  { id: 'account', label: 'Sign-in and privacy', icon: Icon.shield() },
];

export function Portal() {
  const user = A.getSession()?.user || {};
  useWebsite('Your account · Renuvia');
  const b = useBilling();
  const [current, setCurrent] = useState('messages');
  const [asking, setAsking] = useState(false);
  // Fresh figures each time the page opens (the app keeps them for a while)
  useEffect(() => { A.refreshMe().catch(() => null).then(() => loadBilling()); }, []);
  const pick = (id) => { setCurrent(id); document.getElementById(`ac-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const links = [
    ...(user.isAdmin && onComputer() ? [{ label: 'Owner Hub', href: '/admin' }] : []),
    { label: 'Open the App', href: '/' },
    { label: 'Sign Out', onClick: webSignOut },
  ];
  const on = billingOn();
  return html`<${WebShell} brand="Renuvia" items=${on ? SECTIONS : SECTIONS.filter((s) => s.id === 'account')} current=${current} pick=${pick} links=${links}>
    <header class="web-head">
      <h1>Your account</h1>
      <p>Signed in as @${user.username}${user.email ? ` · ${user.email}` : ''}</p>
    </header>
    ${!on && html`<section class="card web-card"><h2>Messages and plans</h2>
      <p class="web-muted">Paid plans haven’t started yet, so there’s nothing to pay for. Everything in Renuvia is yours to use.</p></section>`}
    ${on && !b && html`<section class="card web-card"><p class="web-muted">Loading your plan…</p></section>`}
    ${on && b && html`<div class="web-grid2">
      <${Messages} b=${b} />
      <${Plan} b=${b} />
    </div>
    <${Receipts} b=${b} />`}
    <${Account} />
    ${on && b && (asking ? html`<${Help} b=${b} onClose=${() => setAsking(false)} />`
      : html`<button type="button" class="lp-renu-btn" aria-label="Questions about your account" onClick=${() => { haptic(); setAsking(true); }}><${BotAvatar} size=${56} alive /></button>`)}
  <//>`;
}

// Messages with Renu: used of allowance, when it resets, and a top-up that stands out once they're under a fifth left
function Messages({ b }) {
  const r = b.renu || { used: 0, allowance: 0, left: 0 };
  const low = r.allowance > 0 && r.left / r.allowance < 0.2;
  const pct = r.allowance ? Math.min(100, (r.used / r.allowance) * 100) : 0;
  const reset = b.state === 'trial' ? `Your trial’s ${r.allowance} messages last until ${shortDay(b.until)}.`
    : b.state !== 'active' ? 'Choose a plan to talk to Renu again.'
      : r.left === 0 && r.freesAt ? `More from ${shortDay(r.freesAt)}.`
        : r.fullFrom ? `Your full ${r.fullAllowance} open on ${shortDay(r.fullFrom)}, after the first 14 days.`
          : b.interval === 'year' ? 'Up to your allowance in any 30 days.' : b.until ? `Resets on ${shortDay(b.until)}, when your plan renews.` : '';
  return html`<section id="ac-messages" class="card web-card" aria-labelledby="h-messages">
    <div class="web-card-h"><${BotAvatar} size=${40} alive /><h2 id="h-messages">Messages with Renu</h2></div>
    <p class="web-big">${r.used} <span>of ${r.allowance} used</span></p>
    <div class=${`web-meter ${low ? 'low' : ''}`} role="meter" aria-label="Messages used" aria-valuemin="0" aria-valuemax=${r.allowance} aria-valuenow=${r.used}><i style=${`width:${pct}%`}></i></div>
    <p class="web-muted">${r.left} left${r.extra ? ` (${r.extra} from top-ups)` : ''}. ${reset}</p>
    ${b.topup && html`<button type="button" class=${`btn web-btn ${low ? 'btn-primary' : 'web-btn-line'}`} onClick=${buyTopup}>Buy 100 More Messages · ${TOPUP_PRICE}</button>`}
  </section>`;
}

// The plan: what it is, what it costs, when it renews, and every change they can make
function Plan({ b }) {
  if (b.state !== 'active') {
    return html`<section id="ac-plan" class="card web-card" aria-labelledby="h-plan">
      <h2 id="h-plan">Your plan</h2>
      <p class="web-big">${b.state === 'trial' ? 'Free trial' : 'No plan'}</p>
      <p class="web-muted">${b.state === 'trial' ? `${daysLeft(b.until)} ${daysLeft(b.until) === 1 ? 'day' : 'days'} left, until ${longDay(b.until)}. No card needed until you choose a plan.`
        : 'Your trial has ended. Everything you tracked is safe and waiting for you.'}</p>
      <div class="web-btns"><button type="button" class="btn btn-primary web-btn" onClick=${() => openPricing()}>Choose a Plan</button></div>
    </section>`;
  }
  const yearly = b.interval === 'year';
  return html`<section id="ac-plan" class="card web-card" aria-labelledby="h-plan">
    <h2 id="h-plan">Your plan</h2>
    <div class="web-plan-line"><p class="web-big">${b.planName}</p><p class="web-big">${PRICES[b.plan]?.[b.interval]} <span>a ${yearly ? 'year' : 'month'}</span></p></div>
    <dl class="web-dl">
      <dt>${b.cancelAtPeriodEnd ? 'Ends' : 'Renews'}</dt><dd>${b.until ? longDay(b.until) : '–'}</dd>
      <dt>Each month</dt><dd>${PLAN_INFO[b.plan]?.renu || b.renu?.allowance} messages with Renu</dd>
    </dl>
    ${b.pastDue && html`<p class="web-note warn">Your last payment didn’t go through. Update your card to keep your plan.</p>`}
    ${b.pending && html`<p class="web-note">Switches to <b>${PLAN_INFO[b.pending.plan]?.name} ${b.pending.interval === 'year' ? 'yearly' : 'monthly'}</b> on ${longDay(b.pending.at)}. <button type="button" class="link" onClick=${keepPlan}>Keep Current Plan</button></p>`}
    ${b.cancelAtPeriodEnd && html`<p class="web-note">Your plan ends on <b>${b.until ? longDay(b.until) : 'the end of this period'}</b> and won’t renew.</p>`}
    <div class="web-btns">
      ${b.cancelAtPeriodEnd ? html`<button type="button" class="btn btn-primary web-btn" onClick=${resumePlan}>Resume Plan</button>`
        : html`<button type="button" class="btn btn-primary web-btn" onClick=${() => openChangePlan(b)}>Change Plan</button>`}
      <button type="button" class=${`btn web-btn ${b.pastDue ? 'btn-primary' : 'web-btn-soft'}`} onClick=${openCard}>Update Card</button>
      ${!b.cancelAtPeriodEnd && (b.refundable ? html`<button type="button" class="btn web-btn web-btn-danger" onClick=${openRefund}>Cancel and Get a Refund</button>`
        : html`<button type="button" class="btn web-btn web-btn-danger" onClick=${() => openCancel(b)}>Cancel Plan</button>`)}
    </div>
    ${b.refundable && html`<p class="web-muted small">Within 14 days of subscribing you can cancel for a refund, less what you’ve used.</p>`}
  </section>`;
}

// Every payment, each with Stripe's receipt (downloadable as a PDF)
function Receipts({ b }) {
  const [list, setList] = useState(null);
  const [err, setErr] = useState('');
  useEffect(() => { A.call('GET', '/billing/receipts').then((r) => setList(r.receipts), (e) => setErr(e.message || 'Couldn’t load your receipts. Try again.')); }, [b.state, b.plan, b.interval]);
  return html`<section id="ac-receipts" class="card web-card" aria-labelledby="h-receipts">
    <div class="web-card-h spread"><h2 id="h-receipts">Receipts</h2>${b.refundable && html`<button type="button" class="link" onClick=${openRefund}>Ask for a Refund</button>`}</div>
    ${err && html`<p class="auth-err">${err}</p>`}
    ${!list && !err && html`<p class="web-muted">Loading…</p>`}
    ${list && !list.length && html`<p class="web-muted">No payments yet.</p>`}
    ${list && list.length > 0 && html`<div class="web-table-box"><table class="web-table">
      <thead><tr><th>Date</th><th>What</th><th class="num">Amount</th><th class="num">Receipt</th></tr></thead>
      <tbody>${list.map((r, i) => html`<tr key=${i}><td>${longDay(r.at)}</td><td>${r.what}</td><td class="num">${gbp(r.amount)}</td>
        <td class="num">${r.url ? html`<a href=${r.url} target="_blank" rel="noopener">View</a>` : '–'}</td></tr>`)}</tbody>
    </table></div>`}
  </section>`;
}

// Sign-in and privacy: the same screens as Profile → Account in the app
function Account() {
  const user = A.getSession()?.user || {};
  const rows = [
    ['Email', user.email || '', openChangeEmail],
    ['Password', 'Change', openPassword],
    ['Logged-in devices', 'Sign out everywhere', openSessions],
  ];
  return html`<section id="ac-account" class="card web-card web-rows" aria-labelledby="h-account">
    <h2 id="h-account">Sign-in and privacy</h2>
    ${rows.map(([t, d, go]) => html`<button key=${t} type="button" class="web-row" onClick=${() => { haptic(); go(); }}><span>${t}</span><span class="web-muted">${d} ›</span></button>`)}
    <button type="button" class="web-row danger" onClick=${() => { haptic(); openDeleteAccount(); }}><span>Delete account</span><span class="web-muted">${billingOn() ? 'Ends your plan first' : 'Everything, for good'} ›</span></button>
  </section>`;
}

// Questions about their account, answered from their own details straight away (Renu isn't asked: no cost, nothing used)
function Help({ b, onClose }) {
  const r = b.renu || {};
  const active = b.state === 'active';
  const QS = [
    ['How many messages have I got left?', b.state === 'ended' ? 'Your trial has ended, so there are none right now. Choose a plan to talk to Renu again.'
      : `You’ve ${r.left} of ${r.allowance} left.${active && b.interval === 'month' && b.until ? ` They reset on ${shortDay(b.until)}.` : ''}${b.topup ? ` Need more now? 100 extra are ${TOPUP_PRICE}.` : ''}`],
    [active ? 'When do I renew?' : 'When does my trial end?', active ? (b.cancelAtPeriodEnd ? `Your plan ends on ${longDay(b.until)} and won’t renew.` : `Your ${b.planName} plan renews on ${longDay(b.until)} for ${PRICES[b.plan]?.[b.interval]}.`)
      : b.state === 'trial' ? `Your free week ends on ${longDay(b.until)}. Nothing is charged: there’s no card on file.` : 'Your trial has ended. Choose a plan whenever you’re ready.'],
    ['How do I cancel?', active ? (b.cancelAtPeriodEnd ? 'It’s already cancelled. Tap Resume Plan if you change your mind.' : `Tap Cancel Plan under Your plan. You keep everything until ${longDay(b.until)}, then you won’t be charged again.`)
      : 'There’s nothing to cancel: a free trial just ends, and nothing is charged.'],
    ['Can I get a refund?', b.refundable ? 'Yes. You’re within 14 days of subscribing, so Cancel and Get a Refund gives back what you paid, less what you’ve used.'
      : 'Refunds in the app are for the first 14 days of a plan. For anything else, email hello@renuvia.app and a person will reply.'],
  ];
  const [q, setQ] = useState(-1);
  return html`<aside class="card lp-ask web-help" aria-label="Questions about your account">
    <div class="lp-ask-head"><${BotAvatar} size=${32} alive /><b>Your account</b><button type="button" class="link" onClick=${onClose}>Close</button></div>
    <div class="web-help-qs">${QS.map(([t], i) => html`<button key=${i} type="button" class=${`web-chip ${q === i ? 'on' : ''}`} onClick=${() => { haptic(); setQ(i); }}>${t}</button>`)}</div>
    ${q >= 0 && html`<p class="web-help-a" aria-live="polite">${QS[q][1]}</p>`}
    <p class="web-muted small">Can’t find it? <a href="mailto:hello@renuvia.app">Email us</a> and a person will reply.</p>
  </aside>`;
}

