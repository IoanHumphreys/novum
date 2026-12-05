// Web Push for the logged-in user on this device.
// Whether this phone receives notifications is a device setting (stored locally);
// reminder times are part of the user's synced data (state.notifyPrefs).
import { PUSH } from './config.js';
import { call, getSession } from './api.js';
import * as S from './store.js';
import { toast } from './ui.js';
import { unlockAt } from './letters.js';
import { healthFor } from './content.js';

export const pushConfigured = () => !!(PUSH.server && PUSH.vapidPublicKey);
export const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
export const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
export const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const permission = () => ('Notification' in window ? Notification.permission : 'unsupported');
// What to tell someone when notifications won't switch on
export function blockedMessage(perm = permission()) {
  if (perm === 'default') return 'You didn’t choose Allow. Tap the switch again and pick Allow on the pop-up.';
  if (isIOS()) return 'Your iPhone is blocking notifications for this copy of Renuvia. Check Settings → Notifications → Renuvia (if there are two, it’s the newer one). If it’s already on, swipe Renuvia away in the app switcher and open it again. Still stuck? Delete Renuvia from your Home Screen, add it again, and choose Allow.';
  return 'Notifications are blocked. Allow them for renuvia.app in your browser’s site settings, then try again.';
}

const devKey = () => `renuvia.push:${getSession()?.user?.id || 'anon'}`;
export function deviceState() {
  try { return JSON.parse(localStorage.getItem(devKey())) || { enabled: false, deviceId: '' }; } catch { return { enabled: false, deviceId: '' }; }
}
function setDevice(d) { try { localStorage.setItem(devKey(), JSON.stringify(d)); } catch { /* ignore */ } }
// Carry over a phone that had notifications on before accounts existed
export function adoptLegacyDevice(n) { if (n?.enabled && n.deviceId && !deviceState().enabled) setDevice({ enabled: true, deviceId: n.deviceId }); }

// navigator.serviceWorker.ready never settles if the worker failed to install, so give up after a few seconds
const swReady = (ms = 4000) => Promise.race([
  navigator.serviceWorker.ready,
  new Promise((_, no) => setTimeout(() => no(new Error('Renuvia’s offline helper isn’t running. Close Renuvia fully and open it again.')), ms)),
]);
const b64uToBytes = (s) => {
  const pad = '='.repeat((4 - (s.length % 4)) % 4);
  const bin = atob((s + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
};
// Does a subscription's key (an ArrayBuffer, or null if the browser doesn't say) match ours? Unknown counts as yes.
const sameKey = (buf, b64) => {
  if (!buf) return true;
  const a = new Uint8Array(buf), b = b64uToBytes(b64);
  return a.length === b.length && a.every((x, i) => x === b[i]);
};
const newId = () => (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));

// Your usual tough times (weekday + hour with 3+ cravings or slips in the last 60 days), for the heads-up nudge
export function cravingPeaks(s, now = Date.now()) {
  const since = now - 60 * 864e5;
  const times = [...s.cravings.map((c) => c.t), ...s.quits.flatMap((q) => (q.resets || []).map((r) => S.parseLocal(r.to).getTime()))].filter((t) => t >= since);
  const n = {};
  times.forEach((t) => { const d = new Date(t); const k = `${(d.getDay() + 6) % 7}:${d.getHours()}`; n[k] = (n[k] || 0) + 1; });
  return Object.entries(n).filter(([, c]) => c >= 3).sort((a, b) => b[1] - a[1]).slice(0, 3)
    .map(([k]) => { const [wd, hour] = k.split(':').map(Number); return { wd, hour }; });
}

// Only what the server needs to time notifications
export function settingsPayload(s) {
  const since = S.dayKey(S.addDays(new Date(), -13));
  return {
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    name: getSession()?.user?.firstName || '',
    prefs: s.notifyPrefs,
    // stages: the health timeline as [hours, title], so the Sunday recap can say what your body did that week
    quits: s.quits.map((q) => ({ id: q.id, label: q.label, emoji: q.emoji, startMs: S.quitStart(q).getTime(), monthly: q.monthly,
      stages: (healthFor(q) || []).filter((x) => x.h > 0).slice(0, 12).map((x) => [x.h, x.title]) })),
    // When you beat a craving in SOS in the last 2 weeks (times only), for the recap's "cravings beaten"
    beat: s.cravings.filter((c) => c.beaten && c.t > Date.now() - 14 * 864e5).map((c) => c.t).slice(-60),
    lastCheckin: Object.keys(s.checkins).filter((k) => s.checkins[k].mood).sort().pop() || null,
    habits: s.goals.filter((g) => g.type === 'habit').map((g) => ({ id: g.id, name: g.name, emoji: g.emoji, perWeek: g.perWeek || 7, ...(g.days?.length && g.days.length < 7 ? { days: g.days } : {}), remindAt: g.remindAt || '', ticks: (g.ticks || []).filter((k) => k >= since) })),
    peaks: cravingPeaks(s),
    // Nudges (Fitness): name, times, days (Monday first, [] = every day) and the last 2 days' ticks, so a
    // notification doesn't go out for one already ticked
    nudges: (s.fitness.nudges || []).slice(0, 20).map((n) => ({ id: n.id, name: n.name, times: n.times || [], days: n.days || [],
      ticks: Object.fromEntries(Object.entries(n.log || {}).filter(([k]) => k >= S.dayKey(S.addDays(new Date(), -1)))) })),
    // Planned workout days: the morning reminder, skipped once you've trained that day
    workouts: s.fitness.planAt ? { at: s.fitness.planAt, plan: s.fitness.routines.filter((r) => r.days?.length).slice(0, 10).map((r) => ({ name: r.name, days: r.days })),
      trained: s.fitness.workouts.length ? S.dayKey(new Date(Math.max(...s.fitness.workouts.map((w) => w.start)))) : null } : null,
    // Tough days you planned for: only the date (never the name or your plan), for the reminders
    // Letters to future you: only when each unlocks (never what's in them)
    letters: (s.letters || []).filter((l) => !l.openedAt && l.unlock?.type !== 'sos').map((l) => ({ id: l.id, at: unlockAt(l, s) })).filter((l) => l.at && l.at > Date.now() - 3 * 864e5).slice(0, 20),
    events: (s.events || []).filter((e) => !e.outcome && e.date >= S.dayKey(S.addDays(new Date(), -1))).slice(0, 20).map((e) => ({ id: e.id, date: e.date })),
    // For the Sunday recap: last 2 weeks of moods (m) and average craving (c), nothing else
    days: Object.fromEntries(Object.keys(s.checkins).filter((k) => k >= since).map((k) => {
      const c = s.checkins[k];
      const v = s.quits.map((q) => c[q.id]).filter((x) => typeof x === 'number');
      return [k, { m: c.mood || 0, c: v.length ? +(v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : null }];
    })),
  };
}

// Give up on a step that never answers, with a message saying what to do, instead of "Working…" forever
const within = (ms, p, message) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error(message)), ms))]);

async function register(deviceId) {
  const reg = await swReady();
  let sub = await reg.pushManager.getSubscription();
  // A subscription made with an old server key (after the keys were changed) can't receive anything: swap it
  let swapped = false;
  if (sub && !sameKey(sub.options?.applicationServerKey, PUSH.vapidPublicKey)) {
    try { await sub.unsubscribe(); } catch { /* replaced below either way */ }
    sub = null; swapped = true;
  }
  // The phone asks Google's or Apple's push service for an address. Usually instant, but it can hang
  // (no signal, or Android without Google Play services)
  if (!sub) {
    try {
      sub = await within(15000, reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uToBytes(PUSH.vapidPublicKey) }),
        'Your phone’s notification service didn’t answer. Check your connection, then tap the switch again.');
    } catch (e) { if (swapped) e.keySwap = true; throw e; }
  }
  await within(15000, call('POST', '/subscribe', { id: deviceId, subscription: sub.toJSON(), settings: settingsPayload(S.getState()) }),
    'Renuvia’s server didn’t answer. Check your connection, then tap the switch again.');
  lastSent = JSON.stringify(settingsPayload(S.getState()));
}

// Must be called from a tap: iOS only shows the permission prompt after a user gesture
export async function enablePush() {
  if (!pushConfigured()) throw new Error('Notifications aren’t set up on the server yet.');
  if (!pushSupported()) throw new Error(isIOS() && !isStandalone()
    ? 'On iPhone, add Renuvia to your Home Screen and open it from there, then turn notifications on.'
    : 'This browser doesn’t support push notifications.');
  // Only ask when we don't already have permission (asking again can report "denied" on iPhone)
  let perm = permission();
  if (perm !== 'granted') perm = await Notification.requestPermission();
  if (perm !== 'granted') throw new Error(blockedMessage(perm));
  const d = deviceState();
  const deviceId = d.deviceId || newId();
  try { await register(deviceId); } catch (e) {
    if (e?.name === 'NotAllowedError') throw new Error(blockedMessage('denied'));
    throw e;
  }
  setDevice({ enabled: true, deviceId });
}

export async function disablePush() {
  const d = deviceState();
  try { const reg = await swReady(); const sub = await reg.pushManager.getSubscription(); if (sub) await sub.unsubscribe(); } catch { /* already gone */ }
  if (d.deviceId) { try { await call('POST', '/unsubscribe', { id: d.deviceId }); } catch { /* offline */ } }
  setDevice({ enabled: false, deviceId: d.deviceId });
}

export const sendTest = (delaySec = 0) => call('POST', '/test', { id: deviceState().deviceId, delaySec });

// On every app open: make sure this phone is still registered (Apple can rotate subscriptions)
export async function ensurePush() {
  const d = deviceState();
  if (!d.enabled || !pushConfigured() || !pushSupported() || permission() !== 'granted' || !navigator.onLine) return;
  try { await register(d.deviceId || newId()); } catch (e) {
    console.warn('Renuvia: push re-register failed', e);
    // The old subscription is gone (the server's keys changed) and the phone wouldn't make a new one without
    // a tap: show notifications as off, and say so, so they can be switched back on with one tap
    if (e?.keySwap) {
      setDevice({ enabled: false, deviceId: d.deviceId });
      toast('Notifications were updated. Turn them back on in Profile → Notifications.', { ms: 8000 });
    }
  }
}

// Keep the server's copy of reminder settings current
let lastSent = '';
let timer;
let unsub = null;
export function startPushSync() {
  stopPushSync();
  const run = async () => {
    const d = deviceState();
    if (!d.enabled || !d.deviceId || !pushConfigured() || !navigator.onLine || !getSession()) return;
    const body = JSON.stringify(settingsPayload(S.getState()));
    if (body === lastSent) return;
    try { await call('POST', '/sync', { id: d.deviceId, settings: JSON.parse(body) }); lastSent = body; }
    catch (e) { if (e.status === 404) ensurePush(); else console.warn('Renuvia: push sync failed', e); }
  };
  unsub = S.subscribe(() => { clearTimeout(timer); timer = setTimeout(run, 1500); });
  ensurePush();
}
export function stopPushSync() { if (unsub) unsub(); unsub = null; clearTimeout(timer); lastSent = ''; }
