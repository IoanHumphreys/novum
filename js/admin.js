// Admin page (only for accounts listed in the server’s ADMIN_EMAILS). The first screen is a summary: a status line
// and four numbers. Everything else (money, Renu, accounts, reports, errors, emails, backups, tools) opens on its own
// screen, one tap away.
import { useState, useEffect } from '../vendor/preact-htm.js';
import { html, haptic, openSheet, SheetBar, Group, Row, toast, Skeleton, Icon } from './ui.js';
import * as A from './api.js';
import { confirmSheet } from './shared.js';
import { CodeInput, JunkHint } from './authkit.js';
import { lineIcon } from './goal-icons.js';
import { onComputer } from './web.js';

const ago = (t) => {
  if (!t) return 'never';
  const m = Math.floor((Date.now() - t) / 60000);
  if (m < 2) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} hr${h === 1 ? '' : 's'} ago`;
  const d = Math.floor(h / 24);
  return `${d} day${d === 1 ? '' : 's'} ago`;
};
const when = (t) => new Date(t).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const EVENT = { delivered: 'Delivered', requests: 'Sent', opened: 'Opened', clicks: 'Clicked', softBounces: 'Soft bounce', hardBounces: 'Bounced', blocked: 'Blocked', spam: 'Marked spam', error: 'Error', deferred: 'Delayed', invalid: 'Invalid address' };

// Admin is for a laptop or computer only, like the owner hub: a phone or iPad gets a note instead
const ADMIN_PHONE_NOTE = 'Admin opens on a laptop or computer. Go to renuvia.app/admin there.';
export function openAdmin() { if (!onComputer()) { toast(ADMIN_PHONE_NOTE); return; } openSheet((close) => html`<${Admin} close=${close} />`, { tall: true }); }

// The page is a short summary (status and four numbers) with everything else one tap away, each on its own screen
function openPage(title, render) {
  haptic();
  openSheet((close) => html`<${SheetBar} title=${title} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body admin-page">${render(close)}</div>`, { tall: true });
}
const money = (p) => (p == null ? '–' : `£${(p / 100).toFixed(p >= 100000 ? 0 : 2)}`);
const GREY = '#8E8E93';

function Admin({ close }) {
  const [d, setD] = useState(null);
  const [m, setM] = useState(null);
  const [err, setErr] = useState('');
  const [locked, setLocked] = useState(false);
  const load = async () => {
    setErr('');
    try {
      const [o, mo] = await Promise.all([A.adminOverview(), A.call('GET', '/admin/money').catch(() => null)]);
      setD(o); setM(mo); setLocked(false);
    } catch (e) { if (e.data?.adminCode) setLocked(true); else setErr(e.message); }
  };
  useEffect(() => { load(); }, []);
  const h = d?.health;
  const ok = h && !h.issues.length;
  const lastBackup = d?.backups?.[0];
  return html`
    <${SheetBar} title="Admin" left=${html`<button class="link" onClick=${load}>Refresh</button>`} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body admin">
      ${locked && html`<${Unlock} onDone=${load} />`}
      ${err && html`<p class="auth-err center">${err}</p>`}
      ${!d && !err && !locked && html`<${Skeleton} rows=${4} avatar />`}
      ${d && html`
        <button class=${`card admin-status tap ${ok ? 'ok' : 'warn'}`} onClick=${() => openPage('Health', () => html`<${Health} h=${h} />`)}>
          <span class="admin-dot"></span>
          <span class="row-main"><span class="row-title">${ok ? 'All good' : 'Needs a look'}</span>
            <span class="row-sub">${ok ? 'The app is starting for people and notifications are getting through.' : h.issues.join(' · ')}</span></span>
          <span class="row-chev">${Icon.chevron()}</span>
        </button>

        <div class="tiles admin-tiles">
          <div class="tile"><span class="tile-k">Active today</span><b>${h.active.day}</b><span class="tile-u">${h.active.week} this week</span></div>
          <div class="tile"><span class="tile-k">Accounts</span><b>${d.users.length}</b><span class="tile-u">of ${d.maxUsers} spaces</span></div>
          <div class="tile"><span class="tile-k">Paying</span><b>${m ? m.paying : '–'}</b><span class="tile-u">${m ? `${money(m.mrr)} a month` : 'not set up'}</span></div>
          <div class=${`tile ${d.errorsToday ? 'warn' : ''}`}><span class="tile-k">Errors</span><b>${d.errorsToday ?? 0}</b><span class="tile-u">last 24 hours</span></div>
        </div>

        <${Group} header="Business">
          <${Row} icon=${Icon.pound()} tint=${GREY} title="Money" detail=${m ? `${money(m.mrr)}/mo` : ''} chevron onClick=${() => openPage('Money', () => html`<${Money} m=${m} />`)} />
          ${d.renu && html`<${Row} icon=${Icon.sparkle()} tint=${GREY} title="Renu" detail=${d.renu.today ? `${usd(d.renu.today.spent)} today` : ''} chevron onClick=${() => openPage('Renu', () => html`<${RenuUsage} r=${d.renu} />`)} />`}
        <//>

        <${Group} header="People">
          <${Row} icon=${Icon.users()} tint=${GREY} title="Accounts" detail=${d.users.length} chevron onClick=${() => openPage('Accounts', () => html`<${People} users=${d.users} />`)} />
          <${Row} icon=${Icon.alert()} tint=${GREY} title="Reports" detail=${d.reports?.length || 'None'} chevron onClick=${() => openPage('Reports', () => html`<${Reports} list=${d.reports || []} />`)} />
        <//>

        <${Group} header="App">
          <${Row} icon=${Icon.pulse()} tint=${GREY} title="Errors" detail=${d.errorsToday ? `${d.errorsToday} today` : 'None today'} chevron onClick=${() => openPage('Errors', () => html`<${Errors} versions=${d.versions || []} errors=${d.errors || []} />`)} />
          <${Row} icon=${Icon.mail()} tint=${GREY} title="Emails" sub=${`Codes ${d.emailCodes ? 'on' : 'off'} · bot check ${d.turnstile ? 'on' : 'off'}`} chevron onClick=${() => openPage('Emails', () => html`<${Emails} mail=${d.mail} />`)} />
          <${Row} icon=${Icon.mail()} tint=${GREY} title="Email previews" sub="Every email Renuvia sends, sent to you" chevron onClick=${() => openPage('Email previews', () => html`<${EmailPreviews} />`)} />
          <${Row} icon=${Icon.shield()} tint=${GREY} title="Admin activity" sub="Every admin action: who, what, when" chevron onClick=${() => openPage('Admin activity', () => html`<${AdminLog} />`)} />
          <${Row} icon=${Icon.cloud()} tint=${GREY} title="Backups" detail=${lastBackup ? ago(lastBackup.at) : 'None yet'} chevron onClick=${() => openPage('Backups', () => html`<${Backups} list=${d.backups || []} />`)} />
        <//>

        <${Group} header="Tools">
          <${Row} icon=${Icon.checks()} tint=${GREY} title="Launch check" sub="Everything paid plans need, checked live" chevron onClick=${() => openPage('Launch check', () => html`<${LaunchCheck} />`)} />
          <${Row} icon=${Icon.mail()} tint=${GREY} title="Announce paid plans" sub="One email to everyone, once" chevron onClick=${() => openPage('Announce paid plans', (close) => html`<${Announce} close=${close} />`)} />
          <${Row} icon=${Icon.undo()} tint=${GREY} title="Refund calculator" chevron onClick=${() => openPage('Refund calculator', () => html`<${RefundCalc} />`)} />
          ${d.tester && html`<${Row} icon=${Icon.refresh()} tint=${GREY} title="Start my billing test again" sub="Cancels your test plan and starts a fresh trial" chevron onClick=${resetTest} />`}
        <//>`}
    </div>`;
}

// Billing testers only: cancel the sandbox plan, clear top-ups and offers, and start a new 7-day trial
function resetTest() {
  confirmSheet({
    title: 'Start again?',
    text: 'Your test plan is cancelled straight away in Stripe’s sandbox, your top-ups and offers are cleared, and a fresh 7-day trial with 25 Renu messages starts now. Only works for billing testers.',
    confirm: 'Start Again',
    onConfirm: async () => {
      try {
        await A.call('POST', '/admin/reset-test', {});
        try { Object.keys(localStorage).filter((k) => k === 'renuOffer' || k.startsWith('renuvia.renuWarn') || k === 'renuvia.yearlyOffer').forEach((k) => localStorage.removeItem(k)); } catch { /* blocked */ }
        await A.refreshMe().catch(() => null);
        (await import('./billing.js')).loadBilling();
        toast('Fresh trial started');
      } catch (e) { toast(e.message); }
    },
  });
}

/* ---------- money: paying members, income, trials, leaving, Renu's cost ---------- */
const PLAN_NAME = { base_month: 'Renuvia monthly', base_year: 'Renuvia yearly', plus_month: 'Plus monthly', plus_year: 'Plus yearly' };
function Money({ m }) {
  if (!m) return html`<p class="muted center">Couldn’t load the money figures. Refresh Admin and try again.</p>`;
  const t = m.trials;
  return html`
    <div class="card admin-hero">
      <span class="tile-k">Coming in each month</span>
      <b>${money(m.mrr)}</b>
      <span class="tile-u">${m.paying} paying ${m.paying === 1 ? 'member' : 'members'} · yearly plans counted as a twelfth · VAT included</span>
    </div>
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Trials to plans</span><b>${t?.rate == null ? '–' : pct(t.rate)}</b><span class="tile-u">${t ? `${t.converted} of ${t.ended} ended trials · ${t.running} running` : 'from BILLING_START'}</span></div>
      <div class=${`tile ${m.churn > 0.1 ? 'warn' : ''}`}><span class="tile-k">Left (30 days)</span><b>${m.left30}</b><span class="tile-u">${m.ending} more ending at renewal</span></div>
      <div class="tile"><span class="tile-k">Renu per member</span><b>${m.renu.perPayer == null ? '–' : usd(m.renu.perPayer)}</b><span class="tile-u">30 days · ${m.renu.perMessage == null ? '–' : usd(m.renu.perMessage)} a message</span></div>
      <div class="tile"><span class="tile-k">Top-ups (30 days)</span><b>${m.topups.n}</b><span class="tile-u">${money(m.topups.pence)}</span></div>
    </div>
    <${Group} header="Plans" footer=${m.billingOn ? '' : `Paid plans are only on for billing testers (${m.testers.map((x) => `@${x}`).join(', ') || 'none'}) until BILLING_ON is set.`}>
      ${Object.keys(PLAN_NAME).map((k) => html`<${Row} key=${k} title=${PLAN_NAME[k]} detail=${m.plans[k] || 0} />`)}
      ${m.pastDue > 0 && html`<${Row} title="Card problems" sub="Stripe is retrying their payment" detail=${m.pastDue} />`}
    <//>
    <${PlanCosts} by=${m.byPlan || {}} />
    <${Refunds} r=${m.refunds} />
    <${Reasons} r=${m.reasons} />`;
}

// Each plan's real Renu cost per paying member over 30 days, against its hidden limit (the most one member can cost)
function PlanCosts({ by }) {
  const keys = Object.keys(PLAN_NAME).filter((k) => by[k]);
  return html`<${Group} header="Renu cost per member (30 days)" footer="What Renu actually cost for each plan’s members, against the hidden limit per member. If the average creeps towards the limit, the pricing needs a look.">
    ${keys.length ? keys.map((k) => { const b = by[k]; return html`<${Row} key=${k} title=${PLAN_NAME[k]}
      sub=${`${b.members} ${b.members === 1 ? 'member' : 'members'} · about ${Math.round(b.avgMessages)} of ${b.allowance} messages each · highest ${usd(b.max)}`}
      detail=${`${usd(b.avg)} of $${b.cap}`} />`; }) : html`<${Row} sub="No paying members yet." />`}
  <//>`;
}
const SOURCE = { self: 'In the app', admin: 'From Admin', stripe: 'In Stripe' };
function Refunds({ r }) {
  const list = r?.list || [];
  return html`<${Group} header="Refunds (90 days)" footer=${list.length ? `${r.n30} in the last 30 days, ${money(r.pence30)} in all.` : ''}>
    ${list.length ? list.map((x, i) => html`<${Row} key=${i} title=${`@${x.username || '(deleted)'}`}
      sub=${`${SOURCE[x.source] || x.source} · ${x.kind === 'topup' ? 'Top-up' : PLAN_NAME[x.plan] || 'Plan'} · ${when(x.at)}`} detail=${money(x.amount)} />`)
      : html`<${Row} sub="No refunds." />`}
  <//>`;
}
const REASON = { too_expensive: 'Too expensive', unused: 'Didn’t use it enough', low_quality: 'Renu not helpful enough', missing_features: 'Missing something', switched_service: 'Using something else', other: 'Something else', payment_failed: 'Card kept failing', none: 'Didn’t say' };
function Reasons({ r }) {
  const counts = r?.counts || [];
  const total = counts.reduce((a, x) => a + x.n, 0);
  return html`<${Group} header="Why people cancel (90 days)" footer="From Stripe’s cancel page and the app’s Cancel and Get a Refund. Each plan counts once.">
    ${counts.length ? counts.map((x) => html`<${Row} key=${x.reason} title=${REASON[x.reason] || x.reason} detail=${`${x.n} · ${pct(x.n / total)}`} />`)
      : html`<${Row} sub="Nobody has cancelled." />`}
    ${(r?.comments || []).map((c, i) => html`<${Row} key=${`c${i}`} title=${`“${c.comment}”`} sub=${`@${c.username || '(deleted)'} · ${REASON[c.reason] || c.reason} · ${when(c.at)}`} />`)}
  <//>`;
}

/* ---------- email previews: every email, and a sample of any sent to your own inbox ---------- */
function EmailPreviews() {
  const [d, setD] = useState(null);
  const [err, setErr] = useState('');
  const [sending, setSending] = useState('');
  useEffect(() => { A.call('GET', '/admin/emails').then(setD, (e) => setErr(e.message)); }, []);
  const send = async (x) => {
    if (sending) return;
    haptic(); setSending(x.purpose);
    try { const r = await A.call('POST', '/admin/emails/send', { purpose: x.purpose }); toast(`“${x.name}” sent to ${r.to}`); }
    catch (e) { toast(e.message); }
    setSending('');
  };
  if (err) return html`<p class="auth-err center">${err}</p>`;
  if (!d) return html`<${Skeleton} rows=${6} />`;
  const groups = [...new Set(d.emails.map((x) => x.group))];
  return html`${groups.map((g, i) => html`<${Group} key=${g} header=${g} footer=${i === groups.length - 1 ? `Samples go to ${d.to}, marked [Preview], with made-up details (codes are always 123456). Check them in your phone’s mail app, in dark mode too.` : ''}>
    ${d.emails.filter((x) => x.group === g).map((x) => html`<div class="row" key=${x.purpose}>
      <span class="row-main"><span class="row-title">${x.name}</span><span class="row-sub">${x.when}</span></span>
      <button class="btn btn-tinted sm" disabled=${!!sending} onClick=${() => send(x)}>${sending === x.purpose ? 'Sending…' : 'Send Me'}</button>
    </div>`)}
  <//>`)}`;
}

/* ---------- admin activity: every admin action, newest first (kept a year) ---------- */
const ACTION = { email_preview: 'Sent an email preview', unlock: 'Opened Admin', refund: 'Refunded', reset_password: 'Reset password', announce_plans: 'Sent the paid plans email', announce_move: 'Sent the move email', reset_test: 'Restarted billing test', backup_made: 'Made a backup', backup_downloaded: 'Downloaded a backup' };
function AdminLog() {
  const [d, setD] = useState(null);
  const [err, setErr] = useState('');
  useEffect(() => { A.call('GET', '/admin/log').then((r) => setD(r.log), (e) => setErr(e.message)); }, []);
  if (err) return html`<p class="auth-err center">${err}</p>`;
  if (!d) return html`<${Skeleton} rows=${5} />`;
  return html`<${Group} footer="Every admin action is recorded here and kept for a year. Anything you don’t recognise: change your password and look at Logged-in devices.">
    ${d.length ? d.map((x, i) => html`<${Row} key=${i} title=${`${ACTION[x.action] || x.action}${x.target ? ` @${x.target}` : ''}${x.action === 'refund' && x.detail ? ` · ${x.detail}` : ''}`}
      sub=${`@${x.admin || '?'} · ${when(x.at)}${x.action === 'unlock' && x.detail ? ` · ${x.detail.replace(/^Mozilla\/5\.0 \(([^)]+)\).*/, '$1').slice(0, 60)}` : ''}`} />`)
      : html`<${Row} sub="Nothing yet." />`}
  <//>`;
}

/* ---------- launch check: everything paid plans need, read live from the server and Stripe ---------- */
const STATE = { ok: ['#34C759', 'check'], warn: ['#FF9F0A', 'alert'], bad: ['#FF453A', 'alert'] };
function LaunchCheck() {
  const [d, setD] = useState(null);
  const [err, setErr] = useState('');
  const load = async () => {
    setErr(''); setD(null);
    try {
      const r = await A.call('GET', '/admin/launch-check');
      // The seller's name and address live in the app (Terms of Sale), so the app checks that one
      const { SELLER } = await import('./terms.js');
      const ok = !!(SELLER.name && SELLER.address);
      setD({ ...r, checks: [...r.checks, { group: 'Terms of Sale', title: 'Seller details', state: ok ? 'ok' : 'bad', detail: ok ? `${SELLER.name}, ${SELLER.address}.` : 'Fill in SELLER in js/terms.js (trading name and a postal address), and have the terms checked.' }] });
    } catch (e) { setErr(e.message); }
  };
  useEffect(() => { load(); }, []);
  if (err) return html`<p class="auth-err center">${err}</p>`;
  if (!d) return html`<${Skeleton} rows=${6} />`;
  const bad = d.checks.filter((c) => c.state === 'bad').length;
  const warn = d.checks.filter((c) => c.state === 'warn').length;
  const groups = [...new Set(d.checks.map((c) => c.group))];
  return html`
    <div class=${`card admin-status ${bad ? 'warn' : 'ok'}`}><span class="admin-dot"></span>
      <span class="row-main"><span class="row-title">${bad ? `${bad} to fix` : warn ? 'Ready to test' : 'Ready to launch'}</span>
        <span class="row-sub">${bad ? 'Red ones would break paying or the terms.' : warn ? `${warn} to change on launch day (amber): fine while testing.` : 'Everything checks out.'}</span></span></div>
    ${groups.map((g) => html`<${Group} key=${g} header=${g}>
      ${d.checks.filter((c) => c.group === g).map((c) => html`<${Row} key=${c.title} icon=${Icon[STATE[c.state][1]]()} tint=${STATE[c.state][0]} title=${c.title} sub=${c.detail} />`)}
    <//>`)}
    <div class="center"><button class="link" onClick=${load}>Check Again</button></div>
    <p class="tiny muted center">Read-only: it changes nothing. Steps for each line are in LAUNCH.md (renuvia-server).</p>`;
}

/* ---------- announcing paid plans: one email to everyone, a week or two before BILLING_START ---------- */
function Announce({ close }) {
  const [d, setD] = useState(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { A.call('GET', '/admin/announce-plans').then(setD, (e) => setErr(e.message)); }, []);
  if (err) return html`<p class="auth-err center">${err}</p>`;
  if (!d) return html`<${Skeleton} rows=${4} />`;
  const send = () => confirmSheet({
    title: 'Send to everyone?',
    text: `This emails all ${d.people} people with an email address, once. It can’t be sent again or taken back.`,
    confirm: `Send to ${d.people}`,
    onConfirm: async () => {
      setBusy(true);
      try { const r = await A.call('POST', '/admin/announce-plans', { send: true }); toast(`Sent to ${r.emailed} of ${r.people}`); close(); }
      catch (e) { toast(e.message); setBusy(false); }
    },
  });
  return html`
    <${Group} header="Who and when">
      <${Row} title="Goes to" detail=${`${d.people} ${d.people === 1 ? 'person' : 'people'}`} />
      <${Row} title="Paid plans start" detail=${d.startsOn || 'Not set'} sub=${d.startsOn ? '' : 'Set BILLING_START in wrangler.toml and deploy first: the email says the date.'} />
      ${d.sentAt && html`<${Row} title="Already sent" detail=${when(d.sentAt)} />`}
    <//>
    <${Group} header="The email">
      <div class="row"><span class="row-main"><span class="row-title">${d.email.subject}</span><span class="row-sub admin-email-text">${d.email.text}</span></span></div>
    <//>
    <button class="btn btn-tinted block" disabled=${busy || !d.startsOn || !!d.sentAt} onClick=${send}>${d.sentAt ? 'Already Sent' : busy ? 'Sending…' : `Send to ${d.people} People`}</button>
    <p class="tiny muted center">Send it a week or two before paid plans start. Email only, no notification.</p>`;
}

function People({ users }) {
  return html`<${Group} footer="Tap someone to reset their password if they’re locked out.">
    ${users.map((u) => html`<${Row} key=${u.id} icon=${(u.name || '?')[0]} iconBg="#3B9BFF" title=${`${u.name} · @${u.username}`}
      sub=${`Seen ${ago(u.lastSeen)} · ${u.devices} notif. device${u.devices === 1 ? '' : 's'} · ${u.buddies} buddies`} chevron onClick=${() => openUser(u)} />`)}
  <//>`;
}

function Reports({ list }) {
  if (!list.length) return html`<p class="muted center">No reports. Good.</p>`;
  return html`<${Group} footer="Reported people are blocked for the reporter if they chose to. Reset a password or ask them to delete their account if needed.">
    ${list.map((r, i) => html`<${Row} key=${i} title=${`@${r.reported} · ${r.reason}`} sub=${`From @${r.reporter} · ${when(r.at)}${r.note ? ` · “${r.note}”` : ''}`} />`)}
  <//>`;
}

function Errors({ versions, errors }) {
  return html`
    ${versions.length > 0 && html`<${Group} header="By app version (7 days)" footer="Newest release first. Lots of errors from several people on a new version means that update broke something.">
      ${versions.map((v, i) => {
        const bad = i === 0 && (v.people >= 3 || v.startup >= 2);
        return html`<${Row} key=${v.version} title=${`${v.version.replace(/^renuvia-/, '')} · ${v.n} error${v.n === 1 ? '' : 's'}`}
          sub=${`${v.people || 'No'} ${v.people === 1 ? 'person' : 'people'}${v.startup ? ` · ${v.startup} startup` : ''}${v.top ? ` · ${v.top}` : ''} · last ${ago(v.last)}`}
          detail=${bad ? 'Check' : ''} />`;
      })}
    <//>`}
    <${Group} header="Latest (14 days)" footer="“App” errors happened on someone’s phone; “server” errors on Renuvia’s server. Send me the message if one keeps happening.">
      ${errors.length ? errors.map((e, i) => html`<${Row} key=${i} title=${e.message} sub=${`${e.side === 'server' ? 'Server' : 'App'} · ${e.place || '?'} · ${when(e.at)}`} />`)
        : html`<${Row} sub="No errors. Good." />`}
    <//>`;
}

function Emails({ mail }) {
  return html`<${Group} header="Last 7 days" footer="Codes are hidden. If someone says a code never came, look for their address here.">
    ${mail.length ? mail.map((x, i) => html`<${Row} key=${i} title=${`${EVENT[x.event] || x.event} · ${x.to}`} sub=${`${when(x.at)} · ${x.subject}`} />`)
      : html`<${Row} sub="No emails in the last week." />`}
  <//>`;
}

/* ---------- cooling-off refunds: what to give back, worked out from Stripe and Renu's log ---------- */
// Terms of Sale: cancel within 14 days of first subscribing and get back what was paid, minus whichever is more of the
// share of the period used or the share of Renu messages used. This only works out the amount: refund it in Stripe.
const gbp = (p) => `£${(p / 100).toFixed(2)}`;
const pc = (x) => `${Math.round(x * 100)}%`;
function RefundCalc() {
  const [who, setWho] = useState('');
  const [q, setQ] = useState(null);
  const [busy, setBusy] = useState(false);
  const go = async (e) => {
    e?.preventDefault();
    if (!who.trim() || busy) return;
    setBusy(true); setQ(null);
    try { setQ(await A.call('GET', `/admin/refund-quote?u=${encodeURIComponent(who.trim())}`)); } catch (err) { setQ({ error: err.message }); }
    setBusy(false);
  };
  // Makes the refund in Stripe (to the card they paid with) and ends the plan straight away
  const refund = (quote) => confirmSheet({
    title: 'Refund and end plan?',
    text: `@${quote.username} gets ${gbp(quote.refund)} back on the card they paid with, and their plan ends now. This can’t be undone.`,
    confirm: quote.refund ? `Refund ${gbp(quote.refund)}` : 'End Plan',
    onConfirm: async () => {
      setBusy(true);
      try { const r = await A.call('POST', '/admin/refund', { u: quote.username, amount: quote.refund, confirm: true }); toast(`Refunded ${gbp(r.refunded)} to @${r.username}`); setQ(null); setWho(''); }
      catch (e) { toast(e.message); if (e.data?.quote) setQ({ ...e.data.quote, username: quote.username }); }
      setBusy(false);
    },
  });
  return html`<${Group} header="Refund calculator" footer="For someone who cancels within 14 days of first subscribing. Refund sends the amount back to their card through Stripe and ends their plan. Renewals have no 14-day right. Members can also do this themselves once, in Subscription.">
    <form class="row refund-form" onSubmit=${go}>
      <input class="refund-in" placeholder="Username or email" autocapitalize="none" autocorrect="off" spellcheck="false" value=${who} onInput=${(e) => setWho(e.target.value)} aria-label="Username or email" />
      <button class="btn btn-tinted sm" type="submit" disabled=${busy || !who.trim()}>${busy ? 'Working…' : 'Work It Out'}</button>
    </form>
    ${q?.error && html`<div class="row"><span class="row-main"><span class="row-sub err">${q.error}</span></span></div>`}
    ${q?.none && html`<div class="row"><span class="row-main"><span class="row-sub">${q.reason}</span></span></div>`}
    ${q && !q.error && !q.none && html`
      <${Row} title=${`@${q.username} · ${q.plan}, ${q.interval === 'year' ? 'yearly' : 'monthly'}`} sub=${`Paid ${gbp(q.paid)} on ${when(q.paidAt)} · invoice ${q.invoice}`} />
      <${Row} title="Within the 14 days?" detail=${q.coolingOff ? 'Yes' : 'No'} sub=${`Subscribed ${when(q.started)}`} />
      <${Row} title="Time used" detail=${pc(q.timeShare)} sub=${`${q.daysUsed} of ${q.periodDays} days`} />
      <${Row} title="Renu used" detail=${pc(q.renuShare)} sub=${`${q.used} of ${q.allowance} messages since paying`} />
      <div class="row refund-total ${q.coolingOff ? '' : 'muted'}"><span class="row-main"><span class="row-title">${q.coolingOff ? 'Refund' : 'No refund owed'}</span>
        <span class="row-sub">${q.coolingOff ? `Keeps ${gbp(q.keep)} for the larger share (${pc(Math.max(q.timeShare, q.renuShare))})` : 'Outside the 14 days: cancelling stops renewals only'}</span></span>
        <b>${q.coolingOff ? gbp(q.refund) : '–'}</b></div>
      ${q.coolingOff && q.status !== 'canceled' && html`<div class="row"><button class="btn btn-danger block" disabled=${busy} onClick=${() => refund(q)}>${q.refund ? `Refund ${gbp(q.refund)} and End Their Plan` : 'End Their Plan Now'}</button></div>`}`}
  <//>`;
}

/* ---------- Renu: what the AI coach costs, and what people think of it ---------- */
const usd = (n) => (n >= 1 ? `$${n.toFixed(2)}` : n >= 0.01 ? `${(n * 100).toFixed(1)}¢` : n > 0 ? `${(n * 100).toFixed(2)}¢` : '$0');
const toks = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}k` : String(n));
const WHY_LABEL = { unhelpful: 'Not helpful', wrong: 'Wrong', long: 'Too long', style: 'Not my style' };
export function RenuUsage({ r }) {
  if (!r.tracked) return html`<${Group} header="Renu" footer="Starts counting after the server update (migration 0015)."><//>`;
  const max = Math.max(...r.days.map((x) => x.cost), 0.000001);
  const v = r.votes;
  const rated = v.up + v.down;
  return html`<${Group} header="Renu (7 days)" footer=${`Estimated at Claude’s list prices for the model that wrote each reply. “From cache” is chat Renu had already read, at a small fraction of the price. ${r.total.reused ? `${r.total.reused} retr${r.total.reused === 1 ? 'y' : 'ies'} after a dropped connection got the saved reply for free.` : ''}`}>
    ${r.today && html`<div class=${`card pad ru-today ${r.today.spent >= r.today.cap * 0.8 ? 'warn' : ''}`}>
      <div class="ru-today-h"><span>Today’s spend</span><b>${usd(r.today.spent)} of $${r.today.cap}</b></div>
      <div class="ru-today-bar"><i style=${`width:${Math.min(100, (r.today.spent / r.today.cap) * 100)}%`}></i></div>
      <span class="tile-u">${r.today.spent >= r.today.cap ? 'Limit reached: Renu is resting until midnight UTC.' : `Renu rests for everyone at $${r.today.cap} (RENU_DAILY_USD). Each person can send ${r.today.limit} a day.`}</span>
    </div>`}
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Cost</span><b>${usd(r.total.cost)}</b><span class="tile-u">${usd(r.perReply)} a reply</span></div>
      <div class="tile"><span class="tile-k">Replies</span><b>${r.total.replies}</b><span class="tile-u">from ${r.people} ${r.people === 1 ? 'person' : 'people'}</span></div>
      <div class="tile"><span class="tile-k">From cache</span><b>${r.cacheShare == null ? '–' : pct(r.cacheShare)}</b><span class="tile-u">of ${toks(r.total.input + r.total.cached + r.total.written)} tokens in · ${toks(r.total.output)} out</span></div>
      <div class="tile ${rated && v.down / rated > 0.3 ? 'warn' : ''}"><span class="tile-k">Thumbs (30 days)</span><b>${rated ? pct(v.up / rated) : '–'}</b><span class="tile-u">${rated ? `${v.up} up · ${v.down} down` : 'no votes yet'}</span></div>
    </div>
    <div class="card pad">
      <div class="ah-h">Cost per day</div>
      <div class="ru-bars">${r.days.map((x) => html`<div class="ru-bar" key=${x.day} title=${`${x.replies} replies, ${usd(x.cost)}`}>
        <span class="ru-n">${x.replies || ''}</span><span class="ru-col" style=${`height:${(x.cost / max) * 100}%`}></span><span class="ru-d">${dayName(x.day)}</span></div>`)}</div>
      ${v.down > 0 && html`<div class="ah-h" style="margin-top:14px">Why thumbs down</div>
        <div class="ru-why">${Object.entries(v.reasons).filter(([, n]) => n).map(([k, n]) => html`<span key=${k}>${WHY_LABEL[k]} <b>${n}</b></span>`)}
          ${v.down - Object.values(v.reasons).reduce((a, n) => a + n, 0) > 0 && html`<span>No reason <b>${v.down - Object.values(v.reasons).reduce((a, n) => a + n, 0)}</b></span>`}</div>`}
    </div>
  <//>`;
}

/* ---------- health check: is Renuvia working for people? ---------- */
const pct = (r) => (r == null ? '–' : `${Math.round(r * 100)}%`);
const dayName = (ymd) => new Date(`${ymd}T12:00:00Z`).toLocaleDateString('en-GB', { weekday: 'short' });
function Health({ h }) {
  const ok = !h.issues.length;
  const max = Math.max(1, ...h.push.days.map((x) => x.ok + x.failed + x.gone));
  return html`<section class="group first">
    <div class="ah-status ${ok ? 'ok' : 'warn'}">
      <span class="ah-ic">${lineIcon(ok ? 'ui:check' : 'ui:alert')}</span>
      <span class="row-main"><b>${ok ? 'All good' : 'Needs a look'}</b>
        <span>${ok ? 'No startup problems today and notifications are getting through.' : h.issues.join(' · ')}</span></span>
    </div>
    <div class="tiles admin-tiles">
      <div class="tile"><span class="tile-k">Active</span><b>${h.active.day}</b><span class="tile-u">today · ${h.active.week} this week · ${h.active.month} this month</span></div>
      <div class="tile ${h.push.rate != null && h.push.rate < 0.9 ? 'warn' : ''}"><span class="tile-k">Delivered</span><b>${pct(h.push.rate)}</b><span class="tile-u">${h.push.tracked ? `${h.push.ok} of ${h.push.ok + h.push.failed} notifications, 7 days` : 'starts after the server update'}</span></div>
      <div class="tile ${h.startup.day ? 'warn' : ''}"><span class="tile-k">Startup problems</span><b>${h.startup.day}</b><span class="tile-u">today · ${h.startup.total} in 14 days</span></div>
      <div class="tile"><span class="tile-k">Phones</span><b>${h.devices.total}</b><span class="tile-u">with notifications, ${h.devices.people} people</span></div>
    </div>
    ${h.push.tracked && html`<div class="card pad ah-push">
      <div class="ah-h">Notifications, last 7 days</div>
      <div class="ah-bars">${h.push.days.map((x) => {
        const n = x.ok + x.failed + x.gone;
        return html`<div class="ah-bar" key=${x.day} title=${`${x.ok} delivered, ${x.failed} failed, ${x.gone} expired`}>
          <span class="ah-n">${n || ''}</span>
          <span class="ah-col" style=${`height:${(n / max) * 100}%`}>
            ${x.gone > 0 && html`<i class="g" style=${`flex:${x.gone}`}></i>`}${x.failed > 0 && html`<i class="f" style=${`flex:${x.failed}`}></i>`}${x.ok > 0 && html`<i class="o" style=${`flex:${x.ok}`}></i>`}
          </span>
          <span class="ah-d">${dayName(x.day)}</span>
        </div>`;
      })}</div>
      <div class="ah-key"><span><i class="o"></i>Delivered</span><span><i class="f"></i>Failed</span><span><i class="g"></i>Expired phone</span></div>
    </div>`}
    ${h.startup.list.length > 0 && html`<${Group} header="Startup problems (14 days)" footer="Sent when the app couldn’t start on someone’s phone. Lots from the same device after a release usually means a bad offline copy: ask them to close and reopen Renuvia twice.">
      ${h.startup.list.map((e, i) => html`<div class="row" key=${i}>
        <span class="row-ic" style="background:#FF9F0A">${lineIcon('zap')}</span>
        <span class="row-main"><span class="row-title">${e.message}</span><span class="row-sub">${e.device} · ${when(e.at)}</span></span>
      </div>`)}
    <//>`}
    ${h.storage?.largest?.length > 0 && html`<${Group} header="Saved data, largest" footer=${`Each person’s saved data can be up to about ${Math.round(h.storage.cap / 1000)} KB. Over 70% gets flagged above, and they see a note on Profile.`}>
      ${h.storage.largest.map((x) => html`<div class="row" key=${x.username}>
        <span class="row-main"><span class="row-title">@${x.username}</span><span class="row-sub">${Math.round(x.chars / 1000)} KB</span></span>
        <span class=${`row-detail ${x.pct >= 70 ? 'ah-warn' : ''}`}>${x.pct}%</span>
      </div>`)}
    <//>`}
  </section>`;
}

/* ---------- backups: made every Sunday at 3am UTC, kept for 5 weeks ---------- */
const size = (b) => (b >= 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);
function Backups({ list: initial }) {
  const [list, setList] = useState(initial);
  const [busy, setBusy] = useState('');
  const now = async () => {
    setBusy('new');
    try { const r = await A.adminBackupNow(); setList([r.backup, ...list]); haptic(15); toast('Backup made'); } catch (e) { toast(e.message); }
    setBusy('');
  };
  const download = async (b) => {
    setBusy(b.id);
    try {
      const r = await A.adminBackup(b.id);
      const bytes = Uint8Array.from(atob(r.data), (c) => c.charCodeAt(0));
      const url = URL.createObjectURL(new Blob([bytes], { type: 'application/gzip' }));
      const a = document.createElement('a');
      a.href = url; a.download = `renuvia-backup-${b.id}.json.gz`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      toast('Backup saved');
    } catch (e) { toast(e.message); }
    setBusy('');
  };
  const last = list[0];
  const stale = !last || Date.now() - last.at > 8 * 864e5;
  return html`<${Group} header="Backups" footer="Every table in the database, made each Sunday at 3am and kept for 5 weeks. App data inside is still encrypted. To restore one, save it and follow “Restoring a backup” in the server’s README.">
    ${list.length ? list.map((b) => html`<div class="row" key=${b.id}>
      <span class="row-ic" style="background:#30D158">${lineIcon('ui:download')}</span>
      <span class="row-main"><span class="row-title">${when(b.at)}</span><span class="row-sub">${size(b.bytes)} · ${b.rows} rows · ${ago(b.at)}</span></span>
      <button class="link sm" disabled=${!!busy} onClick=${() => download(b)}>${busy === b.id ? 'Saving…' : 'Save'}</button>
    </div>`) : html`<div class="row"><span class="row-main"><span class="row-sub">No backups yet. The first one is made next Sunday, or tap below.</span></span></div>`}
    <div class="row">
      <span class="row-ic" style=${`background:${stale ? '#FF9F0A' : '#8E8E93'}`}>${lineIcon(stale ? 'ui:alert' : 'ui:plus')}</span>
      <span class="row-main"><span class="row-title">${stale && list.length ? 'Last backup is over a week old' : 'Back up now'}</span></span>
      <button class="link sm b" disabled=${!!busy} onClick=${now}>${busy === 'new' ? 'Backing up…' : 'Back up'}</button>
    </div>
  <//>`;
}

// Admin needs a code from your email first, so a stolen password alone can't open it
function Unlock({ onDone }) {
  const [hint, setHint] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const send = async () => { setBusy(true); setErr(''); try { const r = await A.adminUnlockCode(); setHint(r.emailHint); haptic(10); } catch (e) { setErr(e.message); } setBusy(false); };
  const verify = async (c = code) => {
    if (c.length !== 6 || busy) return;
    setBusy(true); setErr('');
    try { await A.adminUnlock(c); haptic(20); toast('Admin unlocked for 30 minutes'); onDone(); } catch (e) { setErr(e.message); setCode(''); }
    setBusy(false);
  };
  return html`<div class="admin-lock">
    <div class="wiz-emoji">${lineIcon('ui:key')}</div>
    <h2 class="auth-title center">${hint ? 'Check your email' : 'Admin is locked'}</h2>
    <p class="wiz-sub center">${hint ? html`We sent a 6-digit code to <b class="wiz-em">${hint}</b>.` : 'To keep everyone’s details safe, Admin needs a code from your email. It then stays open on this device for 30 minutes.'}</p>
    ${hint ? html`<${JunkHint} email=${hint} /><${CodeInput} value=${code} onChange=${(v) => { setErr(''); setCode(v); }} onComplete=${verify} />
      <button class="link center-link" disabled=${busy} onClick=${send}>Send a new code</button>`
    : html`<button class="btn btn-primary block" disabled=${busy} onClick=${send}>${busy ? 'Sending…' : 'Email Me a Code'}</button>`}
    ${err && html`<p class="auth-err center">${err}</p>`}
  </div>`;
}

function openUser(u) { openSheet((close) => html`<${UserSheet} u=${u} close=${close} />`); }
function UserSheet({ u, close }) {
  const [pw, setPw] = useState('');
  const [busy, setBusy] = useState(false);
  const reset = async () => {
    setBusy(true);
    try { const r = await A.adminResetPassword(u.id); setPw(r.password); haptic(15); } catch (e) { toast(e.data?.adminCode ? 'Admin locked again. Close Admin and unlock it.' : e.message); }
    setBusy(false);
  };
  const copy = async () => { try { await navigator.clipboard.writeText(pw); toast('Copied'); } catch { toast(pw); } };
  return html`
    <${SheetBar} title=${u.name} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <${Group}>
        <${Row} title="Username" detail=${`@${u.username}`} />
        <${Row} title="Email" detail=${u.email} />
        <${Row} title="Joined" detail=${new Date(u.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} />
        <${Row} title="Last seen" detail=${ago(u.lastSeen)} />
        <${Row} title="Logged in on" detail=${`${u.sessions} device${u.sessions === 1 ? '' : 's'}`} />
      <//>
      ${pw ? html`<div class="card pad admin-pw">
          <p class="muted">Temporary password for @${u.username}. Send it to them privately. They’re logged out everywhere and should change it in Account after logging in.</p>
          <div class="admin-pw-v">${pw}</div>
          <button class="btn btn-tinted block" onClick=${copy}>Copy</button>
        </div>`
      : html`<button class="btn btn-danger block" disabled=${busy} onClick=${reset}>${busy ? 'Resetting…' : 'Reset Password'}</button>
        <p class="muted center tiny mt8">Makes a temporary password and logs them out of every device.</p>`}
    </div>`;
}

// The owner hub on the website (hub.js) shows these as pages of its own
export { Unlock, Money, Health, People, Reports, Errors, Emails, EmailPreviews, AdminLog, LaunchCheck, Announce, RefundCalc, Backups, resetTest, PLAN_NAME, usd };
