import { render, useState, useEffect, useLayoutEffect, useRef } from '../vendor/preact-htm.js';
import * as S from './store.js';
import { html, haptic, Icon, SheetHost, lazy, lazyOpen, toast } from './ui.js';
import { startPushSync, stopPushSync, adoptLegacyDevice } from './push.js';
import * as A from './api.js';
import { startSync, stopSync } from './sync.js';
import { consumeNewSignup } from './authkit.js';
import { maybeWelcomeInstalled } from './install.js';
import { checkMilestones, celebrate, CelebrationHost, welcomePlan } from './celebrate.js';
import { startShareSync, stopShareSync, resetBuddies } from './social.js';
import { startProfileSync, stopProfileSync } from './profile.js';
import { Home } from './tabs/home.js';
// Check-in loads the first time its tab is opened, like Fitness, Renu and Profile
const CheckIn = lazy(() => import('./tabs/checkin.js'), 'CheckIn', () => html`<div class="page"><div class="lt"><h1 class="large-title">Check-in</h1></div></div>`);
const openProgress = lazyOpen(() => import('./tabs/progress.js'), 'openProgress');
// Profile and Renu load the first time they're opened (lighter start-up); Renu's face for the tab bar is in renu-core
import { BotAvatar } from './renu-core.js';
import { openActivity, resetActivity, reloadActivityCache, useActivity, ActivityPopup } from './activity.js';
const openSos = lazyOpen(() => import('./sos.js'), 'openSos');
const openPlans = lazyOpen(() => import('./plans.js'), 'openPlans');
const openLetters = lazyOpen(() => import('./letters.js'), 'openLetters');
// The Sunday recap notification opens "Your week" (#recap); its code loads only then
const openRecap = lazyOpen(() => import('./recap.js'), 'openRecap');
const openNudges = lazyOpen(() => import('./fitness/nudges.js'), 'openNudges');
const openBreachWarning = lazyOpen(() => import('./tabs/me.js'), 'openBreachWarning');
import { watchPendingTicks } from './fitness/pending.js';
// Paid plans: the locked screen loads only when it's needed
const Locked = lazy(() => import('./billing.js'), 'Locked', () => html`<div class="boot">RENUVIA</div>`);
const openPricing = lazyOpen(() => import('./billing.js'), 'openPricing');
const offerPlansOnce = lazyOpen(() => import('./billing.js'), 'offerPlansOnce');
const openSubscription = lazyOpen(() => import('./billing.js'), 'openSubscription');
const offerWantedPlan = lazyOpen(() => import('./billing.js'), 'offerWantedPlan');
async function afterPayment() {
  history.replaceState(null, '', '#home');
  toast('Payment received. Setting up your plan…');
  for (let i = 0; i < 8; i++) {
    const u = await A.refreshMe().catch(() => null);
    if (u && u.access === 'active') {
      const m = await import('./billing.js');
      const b = await m.loadBilling();
      // The welcome: plan name and its monthly Renu messages (the full amount, not the first 14 days' half)
      welcomePlan({ name: b?.planName || 'Renuvia', renu: m.PLAN_INFO[b?.plan]?.renu || b?.renu?.allowance || 150 });
      return;
    }
    await new Promise((r) => setTimeout(r, 2500));
  }
  toast('Your payment went through, but your plan is taking a moment. Pull down on Home to refresh.', { ms: 8000 });
}
// The top-up's messages appear once Stripe has told the server (usually a second or two)
async function afterTopup() {
  toast('Payment received. Adding your messages…');
  const m = await import('./billing.js');
  const before = (await m.loadBilling())?.renu?.extra || 0;
  for (let i = 0; i < 8; i++) {
    await new Promise((r) => setTimeout(r, 2000));
    const b = await m.loadBilling();
    if ((b?.renu?.extra || 0) > before || (b?.renu?.left || 0) > 0) { toast('100 more messages added. Thank you.'); return; }
  }
  toast('Your payment went through. The messages can take a minute to appear.', { ms: 8000 });
}
import { WrappedHost } from './wrapped-card.js';
import { Tour } from './tour.js';
import { checkNewBadges } from './badges.js';
import { captureAddLink, pendingAdd, clearPendingAdd } from './connect.js';
import { openPerson } from './profile.js';

// A friend's QR code or link (#add=username) opened Renuvia: remember who, before anything reads the hash
captureAddLink();

// The sign-up, log-in and setup screens are only needed when logged out or setting up, so their code
// (the biggest file in the app) loads then, not on every start. The splash shows while it loads.
const splash = () => html`<div class="boot">RENUVIA</div>`;
const AuthScreen = lazy(() => import('./onboarding.js'), 'AuthScreen', splash);
// The website's signed-in pages: renuvia.app/account (members) and renuvia.app/admin (the owner hub), each loaded only there
const Portal = lazy(() => import('./portal.js'), 'Portal', splash);
const Hub = lazy(() => import('./hub.js'), 'Hub', splash);
const SITE = (location.pathname.match(/^\/(account|admin)(\/|$)/) || [])[1] || null;
const DayZero = lazy(() => import('./onboarding.js'), 'DayZero', splash);
// The Fitness tab (and its exercise library) loads the first time it's opened
const Profile = lazy(() => import('./tabs/me.js'), 'Profile', () => html`<div class="page"><div class="lt"><h1 class="large-title">Profile</h1></div></div>`);
const Bot = lazy(() => import('./tabs/bot.js'), 'Bot', () => html`<div class="bot-page"></div>`);
const Fitness = lazy(() => import('./tabs/fitness.js'), 'Fitness', () => html`<div class="page"><div class="lt"><h1 class="large-title">Fitness</h1></div></div>`);
const openLogger = lazyOpen(() => import('./fitness/logger.js'), 'openLogger');
// Cardio (v80-v81, since removed) kept a recording in progress on the phone: clear any left behind
try {Object.keys(localStorage).filter((k) => k.startsWith('renuvia.cardio.live.')).forEach((k) => localStorage.removeItem(k)); } catch { /* storage unavailable */ }

const TABS = [
  { id: 'home', label: 'Home', icon: Icon.home },
  { id: 'checkin', label: 'Check-in', icon: Icon.checkin },
  // Bot, the AI coach: a raised round button in the middle, showing the avatar you picked
  { id: 'bot', label: 'Renu', raised: true },
  { id: 'fitness', label: 'Fitness', icon: Icon.dumbbell },
  { id: 'profile', label: 'Profile', icon: Icon.profile },
];

/* ============ APP SHELL ============ */
function TabBar({ tab, go, dot, unread, bot }) {
  const plain = (t) => html`<button data-tab=${t.id} class="tab ${tab === t.id ? 'on' : ''}" aria-current=${tab === t.id ? 'page' : undefined} onClick=${() => go(t.id)}
      aria-label=${t.id === 'home' && unread ? `Home, ${unread} new in Activity` : undefined}>
      <span class="tab-ic">${t.icon()}${t.id === 'checkin' && dot && html`<i class="tab-dot"></i>`}${t.id === 'home' && unread > 0 && html`<i class="tab-count">${unread > 9 ? '9+' : unread}</i>`}</span><span class="tab-l">${t.label}</span></button>`;
  // Bot sits in the exact middle: the tabs before it share the left half, the ones after it the right half
  const mid = TABS.findIndex((t) => t.raised);
  return html`<nav class="tabbar" aria-label="Main"><div class="tab-grid">
    <div class="tab-side">${TABS.slice(0, mid).map(plain)}</div>
    <button data-tab="bot" class="tab tab-raised ${tab === 'bot' ? 'on' : ''}" aria-current=${tab === 'bot' ? 'page' : undefined} onClick=${() => go('bot')} aria-label=${bot.name}>
      <span class="tab-orb"><${BotAvatar} look=${bot.look} size=${46} alive /></span><span class="tab-l">${bot.name}</span></button>
    <div class="tab-side">${TABS.slice(mid + 1).map(plain)}</div>
  </div></nav>`;
}

const root = document.documentElement;

function onScroll() {
  const y = window.scrollY;
  root.style.setProperty('--st', Math.max(0, Math.min(1, (y - 10) / 30)).toFixed(3));
  root.style.setProperty('--ov', (1 + Math.max(0, -y) * 0.0016).toFixed(4));
  root.classList.toggle('scrolled', y > 30);
}

window.addEventListener('scroll', onScroll, { passive: true });

// Errors in the app get reported (at most 5 per visit, no duplicates) so the Admin page can show them
const reported = new Set();
function report(place, message, detail) {
  if (!message || reported.size >= 5 || reported.has(message)) return;
  if (/Script error|ResizeObserver|Load failed|NetworkError|Failed to fetch|AbortError|ethereum|cloudflareinsights/i.test(message) || /-extension:\/\//i.test(detail || '')) return; // noise, offline or extensions
  reported.add(message);
  A.reportError(place, message, detail);
}
window.addEventListener('error', (e) => report(`${(e.filename || '').split('/').slice(-2).join('/')}:${e.lineno || 0}`, e.message, e.error?.stack));
window.addEventListener('unhandledrejection', (e) => report('promise', e.reason?.message || String(e.reason || ''), e.reason?.stack));

function App({ s }) {
  // A plan picked on the landing page before signing up: offer it once they're in
  useEffect(() => { const t = setTimeout(() => offerWantedPlan(), 1500); return () => clearTimeout(t); }, []);
  // #reset comes from "This wasn't me" in a new-login email: when logged in, Profile has the password and devices settings
  // #goals is the old Goals tab (habit reminders still link to it): goals now live in Fitness
  // #progress is the old Progress tab: it now opens from Profile
  const startProgress = location.hash === '#progress';
  // #nudges (a nudge notification) opens Fitness with Nudges on top
  const startNudges = location.hash === '#nudges';
  const initial = location.hash === '#reset' ? 'profile' : location.hash === '#goals' || startNudges ? 'fitness' : location.hash === '#progress' ? 'profile' : location.hash.slice(1);
  const [tab, setTab] = useState(TABS.some((t) => t.id === initial) ? initial : 'home');
  useEffect(() => {
    if (initial === 'activity') { history.replaceState(null, '', '#home'); setTimeout(openActivity, 400); }
    if (initial === 'sos') { history.replaceState(null, '', '#home'); setTimeout(openSos, 400); }
    if (initial === 'plan') { history.replaceState(null, '', '#home'); setTimeout(openPlans, 400); }
    if (initial === 'letters') { history.replaceState(null, '', '#home'); setTimeout(openLetters, 400); }
    if (startProgress) { history.replaceState(null, '', '#profile'); setTimeout(openProgress, 400); }
    if (initial === 'recap') { history.replaceState(null, '', '#home'); setTimeout(openRecap, 400); }
    if (startNudges) { history.replaceState(null, '', '#fitness'); setTimeout(openNudges, 400); }
    // #pricing (the trial-ending email) opens the plan picker; #billing=cancelled (back from Stripe without paying) just tidies up
    if (initial === 'pricing') { history.replaceState(null, '', '#home'); setTimeout(openPricing, 400); }
    // #subscription (the yearly renewal email) opens Subscription over Profile
    if (initial === 'subscription') { history.replaceState(null, '', '#profile'); setTab('profile'); setTimeout(openSubscription, 400); }
    if (initial === 'billing=cancelled') history.replaceState(null, '', '#home');
    if (initial === 'billing=card') { history.replaceState(null, '', '#profile'); setTab('profile'); setTimeout(() => toast('Card updated.'), 600); }
    // Back from paying for a top-up: Stripe tells the server a moment later, so check a few times
    if (initial === 'billing=topup') { history.replaceState(null, '', '#bot'); setTab('bot'); afterTopup(); }
    // Just logged in with a password found in a data breach elsewhere: suggest changing it
    if (A.takeBreachNote()) setTimeout(openBreachWarning, 900);
    // Nudges ticked with Done on a notification while the app was closed
    watchPendingTicks();
  }, []);
  const scrolls = useRef({});
  const go = (t, { quiet } = {}) => {
    if (t === tab) { if (!quiet) window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    scrolls.current[tab] = window.scrollY;
    if (!quiet) haptic();
    history.replaceState(null, '', '#' + t);
    // Opening Renu without a plan: the plans, once a day, over Renu (close to carry on)
    if (t === 'bot') setTimeout(offerPlansOnce, 350);
    // Smooth switch: the old tab fades out and the new one slides in from the side you tapped (iOS 18+ and
    // recent Chrome; others switch instantly, as before). Skipped when Reduce Motion is on.
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { setTab(t); return; }
    const ids = TABS.map((x) => x.id);
    document.documentElement.dataset.tabDir = ids.indexOf(t) > ids.indexOf(tab) ? 'fwd' : 'back';
    // Preact draws the new tab a moment after setTab; wait for that before the "after" snapshot
    const vt = document.startViewTransition(() => { setTab(t); return new Promise((r) => setTimeout(r, 0)); });
    // Tapping tabs quickly cancels the previous transition, which is fine: don't report it as an error
    const ignore = () => {};
    vt.ready.catch(ignore); vt.finished.catch(ignore); vt.updateCallbackDone.catch(ignore);
  };
  useLayoutEffect(() => { window.scrollTo(0, scrolls.current[tab] || 0); onScroll(); }, [tab]);
  // Notification taps navigate to e.g. #checkin
  useEffect(() => {
    const on = () => {
      const h = location.hash.slice(1);
      if (h === 'activity') { setTab('home'); history.replaceState(null, '', '#home'); openActivity(); return; }
      if (h === 'sos') { setTab('home'); history.replaceState(null, '', '#home'); openSos(); return; }
      if (h === 'plan') { setTab('home'); history.replaceState(null, '', '#home'); openPlans(); return; }
      if (h === 'letters') { setTab('home'); history.replaceState(null, '', '#home'); openLetters(); return; }
      if (h === 'recap') { setTab('home'); history.replaceState(null, '', '#home'); openRecap(); return; }
      if (h === 'progress') { setTab('profile'); history.replaceState(null, '', '#profile'); openProgress(); return; }
      if (h === 'goals') { setTab('fitness'); history.replaceState(null, '', '#fitness'); return; }
      if (h === 'nudges') { setTab('fitness'); history.replaceState(null, '', '#fitness'); openNudges(); return; }
      if (h === 'pricing') { setTab('home'); history.replaceState(null, '', '#home'); openPricing(); return; }
      if (h === 'subscription') { setTab('profile'); history.replaceState(null, '', '#profile'); openSubscription(); return; }
      if (h === 'billing=cancelled') { history.replaceState(null, '', '#home'); return; }
      // Paid inside the app (the in-app payment form finished): the same checks as coming back from Stripe's page
      if (h === 'billing=done') { setTab('home'); afterPayment(); return; }
      if (h === 'billing=topup') { history.replaceState(null, '', '#bot'); setTab('bot'); afterTopup(); return; }
      // Back from a bank check while saving a new card (the webhook puts it on the plan)
      if (h === 'billing=card') { setTab('profile'); history.replaceState(null, '', '#profile'); toast('Card updated.'); return; }
      if (TABS.some((t) => t.id === h)) setTab(h);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  useEffect(() => { const t = setTimeout(maybeWelcomeInstalled, 700); return () => clearTimeout(t); }, []);
  // Opened from a friend's QR code or link: show their profile, with "Add buddy" (after the tour, if it's showing)
  useEffect(() => {
    const go = () => {
      const u = pendingAdd();
      if (!u) return;
      clearPendingAdd();
      if (u.toLowerCase() === (A.getSession()?.user?.username || '').toLowerCase()) { toast('That’s your own code. Show it to a friend to scan'); return; }
      openPerson(u);
    };
    if (!s.tourDone) return undefined; // runs again once the tour is finished
    const t = setTimeout(go, 900);
    const onHash = () => { captureAddLink(); go(); };
    window.addEventListener('hashchange', onHash);
    return () => { clearTimeout(t); window.removeEventListener('hashchange', onHash); };
  }, [s.tourDone]);
  const Screen = { home: Home, checkin: CheckIn, bot: Bot, fitness: Fitness, profile: Profile }[tab];
  const needCheckin = !s.checkins[S.dayKey()]?.mood;
  // New milestones get a celebration (checked on open, then every minute)
  useEffect(() => {
    const run = () => { celebrate(checkMilestones()); checkNewBadges(); };
    const t = setTimeout(run, 1200);
    const iv = setInterval(run, 60000);
    return () => { clearTimeout(t); clearInterval(iv); };
  }, []);
  // Number on the Renuvia app icon: unseen activity, plus 1 until today's check-in is done.
  // (Works on iPhone Home Screen apps and computers. Android shows a dot from the notifications instead.)
  const act = useActivity();
  const badgeN = (act.unread || 0) + (needCheckin ? 1 : 0);
  useEffect(() => {
    try { if ('setAppBadge' in navigator) (badgeN ? navigator.setAppBadge(badgeN) : navigator.clearAppBadge()).catch(() => {}); } catch { /* not supported */ }
  }, [badgeN]);
  return html`<div class="app">
    <div class="ambient" aria-hidden="true"><i></i><i></i><i></i></div>
    <main class="screen ${tab === 'bot' ? 'screen-bot' : ''}" key=${tab}><${Screen} s=${s} go=${go} /></main>
    <${TabBar} tab=${tab} go=${go} dot=${needCheckin} unread=${act.unread || 0} bot=${s.bot} />
    <${ActivityPopup} />
    <${Tour} s=${s} go=${go} />
  </div>`;
}

// "A new version is ready" banner (set by index.html when a new service worker takes over)
function UpdateBanner() {
  const [show, setShow] = useState(!!window.__renuviaUpdate);
  useEffect(() => { const on = () => setShow(true); window.addEventListener('renuvia-update', on); return () => window.removeEventListener('renuvia-update', on); }, []);
  // (members only: a visitor on the landing page just gets the new version next time they open it)
  if (!show || !A.getSession()) return null;
  // A dark glass card above the tab bar: the app icon, a short message, Update, and × to deal with it later
  return html`<div class="update-bar" role="status">
    <img src="icons/icon-192-v5.png" alt="" width="40" height="40" class="ub-ic" />
    <span class="ub-t"><b>Update ready</b><small>A new version of Renuvia is waiting</small></span>
    <button class="ub-go" onClick=${() => { haptic(10); location.reload(); }}>Update</button>
    <button class="ub-x" aria-label="Later" onClick=${() => setShow(false)}>${Icon.plus()}</button>
  </div>`;
}

// No signal: a calm card above the tab bar saying what still works (everything they log saves on this phone and syncs
// later; SOS works). × hides it until the next time the signal drops. Not on Renu's tab, which says "Offline" itself.
function OfflineBar() {
  const [off, setOff] = useState(!navigator.onLine);
  const [hidden, setHidden] = useState(false);
  const [onBot, setOnBot] = useState(location.hash.startsWith('#bot'));
  useEffect(() => {
    const down = () => { setOff(true); setHidden(false); };
    const up = () => setOff(false);
    const hash = () => setOnBot(location.hash.startsWith('#bot'));
    window.addEventListener('offline', down); window.addEventListener('online', up); window.addEventListener('hashchange', hash);
    return () => { window.removeEventListener('offline', down); window.removeEventListener('online', up); window.removeEventListener('hashchange', hash); };
  }, []);
  if (!off || hidden || onBot || window.__renuviaUpdate) return null;
  return html`<div class="update-bar offline-bar" role="status">
    <span class="ob-ic">${Icon.wifiOff()}</span>
    <span class="ub-t"><b>You’re offline</b><small>Everything you log saves on this phone. SOS still works.</small></span>
    <button class="ub-x" aria-label="Hide" onClick=${() => setHidden(true)}>${Icon.plus()}</button>
  </div>`;
}

// Decides what to show: auth → loading → Day Zero → the app
function Root() {
  const [session, setSess] = useState(A.getSession());
  const [s, setS] = useState(S.getState());
  const [ready, setReady] = useState(false);
  useEffect(() => A.onSession(setSess), []);
  useEffect(() => S.subscribe((st) => setS(st)), []);
  useEffect(() => { try { navigator.storage?.persist?.(); } catch { /* not supported */ } }, []);

  const uid = session?.user?.id;
  useEffect(() => {
    if (!uid) { stopSync(); stopPushSync(); stopShareSync(); stopProfileSync(); resetBuddies(); resetActivity(); S.closeUser({ wipe: false }); setReady(true); return; }
    S.openUser(uid);
    reloadActivityCache();
    // New account on a device that already had pre-account Renuvia data: bring it across
    if (consumeNewSignup()) {
      const legacy = S.legacyState();
      if (legacy) {
        S.replaceState({ ...legacy, setupDone: false });
        adoptLegacyDevice(legacy.notify);
        S.clearLegacy();
      }
    }
    setReady(S.getState().setupDone);
    Promise.resolve(startSync(uid)).finally(() => setReady(true));
    startPushSync();
    startShareSync();
    startProfileSync();
    A.refreshMe().then((u) => {
      const dob = S.getState().profile.dob;
      if (u && !u.dob && dob) A.updateMe({ dob }).catch(() => { /* try again next open */ });
    }).catch(() => { /* offline or expired: handled by api.js */ });
  }, [uid]);

  // Back from Stripe's payment page (#billing=done): Stripe tells the server a moment later, so check a few times
  useEffect(() => { if (uid && location.hash === '#billing=done') afterPayment(); }, [uid]);
  // renuvia.app/#terms and /#privacy open those notices, signed in or not (Stripe's pages link to them)
  useEffect(() => {
    const open = () => {
      const h = location.hash.slice(1);
      if (h !== 'terms' && h !== 'privacy') return;
      history.replaceState(null, '', location.pathname + location.search);
      if (h === 'terms') import('./terms.js').then((m) => m.openTerms());
      else import('./privacy.js').then((m) => m.openPrivacy());
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);

  let body;
  // renuvia.app/account and /admin: sign in if needed, then the page (no setup or lock screens: it's the website)
  if (SITE) body = session ? (SITE === 'admin' ? html`<${Hub} />` : html`<${Portal} />`) : html`<${AuthScreen} site=${SITE} />`;
  else if (!session) body = html`<${AuthScreen} />`;
  else if (!ready) body = html`<div class="boot">RENUVIA</div>`;
  else if (!s.setupDone) body = html`<${DayZero} user=${session.user} />`;
  // Paid plans: a trial or plan that has ended locks the app (SOS, crisis numbers, data and deleting stay open)
  else if (session.user?.access === 'ended') body = html`<${Locked} user=${session.user} />`;
  else body = html`<${App} s=${s} />`;
  return html`${body}<${CelebrationHost} /><${WrappedHost} /><${SheetHost} />${!SITE && html`<${UpdateBanner} /><${OfflineBar} />`}`;
}

render(html`<${Root} />`, document.getElementById('app'));
// Tells boot.js the app started, so its self-repair doesn't kick in
window.__renuviaBooted = true;
