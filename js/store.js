// Renuvia: per-user data store, date helpers and derived calculations.
// The server holds each account's data (encrypted); this keeps a cached copy per user
// on the device so the app opens instantly and works offline. See sync.js.
import { OLD_MINUTES } from './content.js';

const LEGACY_KEY = 'renuvia.v1'; // pre-accounts data on this device
let KEY = null;                // 'renuvia.v1:<userId>' while someone is logged in
const DAY = 864e5;
const MONTH_DAYS = 365.25 / 12;

/* ---------- dates ---------- */
const pad = (n) => String(n).padStart(2, '0');
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const parseDay = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
// 'YYYY-MM-DDTHH:mm' parsed as local time (avoids older Safari quirks)
export const parseLocal = (s) => {
  const [d, t = '00:00'] = s.split('T');
  const [y, m, dd] = d.split('-').map(Number);
  const [hh, mm] = t.split(':').map(Number);
  return new Date(y, m - 1, dd, hh || 0, mm || 0);
};
export const toLocalInput = (date) => `${dayKey(date)}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
export const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const daysBetween = (a, b) => Math.round((parseDay(dayKey(b)) - parseDay(dayKey(a))) / DAY);
export const weekStart = (d) => { const x = parseDay(dayKey(d)); const wd = (x.getDay() + 6) % 7; return addDays(x, -wd); };
export const fmtDate = (d, opts = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  (typeof d === 'string' ? parseDay(d) : d).toLocaleDateString('en-GB', opts);
export const money = (n, dp = 2) => '£' + n.toLocaleString('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp });
export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

/* ---------- default state ---------- */
export const DEFAULT_PREFS = { milestones: true, checkin: true, checkinAt: '21:00', habits: true, habitsAt: '18:00', recap: true, recapAt: '19:00', buddies: true, nudges: true };

// Fitness (see js/fitness/data.js for the exercise ids):
//   workouts: [{ id, start, end, name, rid (routine id or null), note, ex: [{ x: exerciseId, note, sets: [{ kg, r, s (secs), w (warm-up), d (done), pb }] }] }]
//   routines: [{ id, name, ex: [{ x, sets, reps }] }] · custom: your own exercises [{ id, n, m, s, eq, t, how }]
//   active: the workout in progress (same shape as a workout, no end; restEnd = when the rest timer ends) · rest: rest timer in seconds
// routines: { id, name, prog, ex, days: [0-6, Monday first] (planned days, optional) }
// nudges (v161): small daily things to tick off, { id, name, icon, times: ['HH:MM'], days: [0-6] ([] = every day), log: { 'YYYY-MM-DD': n } }
// planAt: 'HH:MM' for the "workout planned today" notification, '' = off
export const defaultFitness = () => ({ workouts: [], routines: [], custom: [], active: null, rest: 90, nudges: [], planAt: '08:00' });

export const defaultBot = () => ({ v: 3, name: 'Renu', look: 'blue', bg: 'night', useData: true, agreedAt: 0, chat: [], history: [],
  // "Your coach": style sliders 0-4 (2 = middle), a preset id, focus areas, and things the coach remembers [{ id, text }]
  style: { tone: 2, length: 2, energy: 2, push: 2 }, preset: '', focus: [], memory: [], learn: true,
  // Personality cards (v133): one role id ('' = Renu's usual self) and up to two touch ids
  role: '', touches: [] });
// Before v133 you picked a preset and four sliders: carry that over to the cards once (v: 4)
const ROLE_OF_PRESET = { coach: 'coach', friend: 'friend', calm: 'mentor', straight: 'coach' };
function withCards(b) {
  if (b.v >= 4) return b;
  const st = b.style || {};
  const touches = [];
  if (b.preset === 'straight' || st.push >= 4) touches.push('tough');
  if (st.length <= 0) touches.push('short');
  return { ...b, v: 4, role: ROLE_OF_PRESET[b.preset] || '', touches: touches.slice(0, 2) };
}

export function defaultState() {
  return {
    version: 2,
    setupDone: false, // Day Zero finished
    tourDone: false, // seen the quick tour of the tabs (shown once after Day Zero)
    profile: { dob: '', heightCm: null, weights: [] },
    // { id, kind, label, emoji, color, start: 'YYYY-MM-DDTHH:mm', monthly, best, resets }
    quits: [],
    checkins: {},
    goals: [],
    reasons: [],
    // { id, t, quitIds, triggers, beaten, secs }
    cravings: [],
    // lung tests: { t, score, dur (s), strength (0-1), steady (0-1) }
    lungTests: [],
    // if-then plans: { '<trigger>': 'what I’ll do instead' }
    plans: {},
    // tough days coming up: { id, date: 'YYYY-MM-DD', title, emoji, trigger, plan, outcome: null | 'quit' | 'slip' }
    events: [],
    // letters to future you: { id, at (written), text, audio (data URL, optional), unlock: { type: 'days', days, quitId } | { type: 'date', date } | { type: 'sos' }, openedAt }
    letters: [],
    // things you're saving for: { id, emoji, name, price }
    wishlist: [],
    // milestones already celebrated: { '<quitId>@<start>': days }
    celebrated: {},
    shareStreaks: false, // show my streaks to buddies (and followers)
    // profile: DiceBear avatar { style, seed, bg }, bio, 'buddies' (private) | 'public'
    social: { avatar: null, banner: null, bio: '', visibility: 'buddies' },
    notifyPrefs: { ...DEFAULT_PREFS },
    fitness: defaultFitness(),
    // Bot, the AI coach: name, look (avatar preset), bg (chat background), useData (send a summary of your data),
    // agreedAt (read the intro), chat: [{ id, role: 'me' | 'bot', text, t, react, help, failed }] (last 80 kept)
    bot: defaultBot(),
    createdAt: new Date().toISOString(),
    savedAt: 0,
  };
}

/* ---------- store ---------- */
let state = defaultState();
const subs = new Set();
const emit = (info = {}) => subs.forEach((f) => f(state, info));

export function migrate(s) {
  const d = defaultState();
  // Time-per-day defaults changed (nicotine 20, cannabis 30): drop a saved value that's just the old default
  const quits = (s.quits || []).map((q) => {
    const x = { best: 0, resets: [], monthly: 0, ...q, kind: q.kind || q.id };
    // "Weed" is called Cannabis now (only the default name; a name someone typed themselves is kept)
    if (x.kind === 'weed' && x.label === 'Weed') x.label = 'Cannabis';
    // Names typed for "Something else" start with a capital
    if (x.kind === 'other' && typeof x.label === 'string' && /^\p{Ll}/u.test(x.label)) x.label = x.label[0].toUpperCase() + x.label.slice(1);
    if (!s.minutesV2 && x.minutes === OLD_MINUTES[x.kind]) delete x.minutes;
    return x;
  });
  // Money goals used to fill from the quit counters; now you log what you save yourself
  const goals = (s.goals || []).map((g0) => {
    // Ready-made "Stay … -free through 2027" goals follow the new wording: "Stay cannabis free through 2027"
    const g = /^Stay .+-free through 2027$/.test(g0.name || '') ? { ...g0, name: g0.name.replace(/\bweed-free\b/i, 'cannabis-free').replace(/-free /, ' free ') } : g0;
    // The ready-made water goal counts millilitres now (once: if it's switched off after this, it stays off)
    if (!s.waterMl && g.type === 'habit' && /^Drink 2 litres of water$/i.test(g.name || '') && !(Number(g.dailyTarget) > 0)) return { ...g, dailyTarget: 2000, dailyUnit: 'ml' };
    // The ready-made gym goal follows the workout plan now (once)
    if (!s.gymV1 && g.type === 'habit' && (g.preset === 'gym' || /^Gym \d× a week$/.test(g.name || ''))) return { ...g, gym: true };
    if (g.auto !== 'money') return g;
    const { auto, quitId, ...rest } = g;
    return { ...rest, mode: 'sum', unit: '£', entries: g.entries || [], name: String(g.name || '').replace(/ from quitting$/, '') };
  });
  const out = {
    ...d, ...s,
    version: 2,
    minutesV2: true,
    waterMl: true,
    gymV1: true,
    // Accounts from before the tour existed have already found their way around
    tourDone: s.tourDone ?? !!s.setupDone,
    profile: { ...d.profile, ...(s.profile || {}) },
    quits, checkins: s.checkins || {}, goals,
    reasons: s.reasons || [], cravings: s.cravings || [],
    wishlist: s.wishlist || [], plans: s.plans || {}, events: s.events || [], letters: s.letters || [], lungTests: s.lungTests || [], celebrated: s.celebrated || {}, shareStreaks: !!s.shareStreaks,
    social: { avatar: null, banner: null, bio: '', visibility: 'buddies', ...(s.social || {}) },
    notifyPrefs: { ...DEFAULT_PREFS, ...(s.notifyPrefs || {}), ...pickPrefs(s.notify) },
    fitness: { ...defaultFitness(), ...(s.fitness || {}) },
    // The coach is always called Renu (it was Bot, then Nova; for a while you could rename it, but not any more)
    bot: withCards({ ...defaultBot(), ...(s.bot || {}), name: 'Renu' }),
  };
  out.goals = out.goals.map((g) => ({ ...g }));
  syncGym(out);
  return out;
}
const pickPrefs = (n) => (n ? Object.fromEntries(Object.keys(DEFAULT_PREFS).filter((k) => k in n).map((k) => [k, n[k]])) : {});

function save() {
  if (!KEY) return;
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.warn('Renuvia: save failed', e); }
}
export const getState = () => state;
export const subscribe = (fn) => { subs.add(fn); return () => subs.delete(fn); };

// Switch to a logged-in user's cached data
export function openUser(userId) {
  KEY = `renuvia.v1:${userId}`;
  let next = defaultState();
  try { const raw = localStorage.getItem(KEY); if (raw) next = migrate(JSON.parse(raw)); } catch (e) { console.warn('Renuvia: could not read saved data', e); }
  state = next;
  emit({ remote: true });
}
// Log out: forget this user's cached data on the device
export function closeUser({ wipe = true } = {}) {
  if (KEY && wipe) { try { localStorage.removeItem(KEY); } catch { /* ignore */ } }
  KEY = null;
  state = defaultState();
  emit({ remote: true });
}

// update(draft => { ...mutate... })
export function update(fn) {
  const draft = JSON.parse(JSON.stringify(state));
  fn(draft);
  syncGym(draft);
  draft.savedAt = Date.now();
  state = draft;
  save();
  emit({});
}
// Replace everything. remote=true means it came from the server (don't sync it back).
export function replaceState(next, { remote = false } = {}) {
  state = migrate(next);
  if (!remote) state.savedAt = Date.now();
  save();
  emit({ remote });
}

/* ---------- data from before accounts ---------- */
export function legacyState() {
  try { const raw = localStorage.getItem(LEGACY_KEY); return raw ? migrate(JSON.parse(raw)) : null; } catch { return null; }
}
export function clearLegacy() { try { localStorage.removeItem(LEGACY_KEY); } catch { /* ignore */ } }

export function exportJSON(account = null, server = null) {
  // account: your name, username, email and birthday, so the file is a full copy of what Renuvia holds about you
  // server: what Renuvia's server holds about you outside this save (profile, buddies, follows, activity, devices)
  return JSON.stringify({ app: 'renuvia', exportedAt: new Date().toISOString(), ...(account ? { account } : {}), data: state, ...(server ? { server } : {}) }, null, 2);
}
export function importJSON(text) {
  const obj = JSON.parse(text);
  // (a backup file saved before the rename says app: 'novum': still welcome)
  const data = obj && (obj.app === 'renuvia' || obj.app === 'novum') ? obj.data : obj;
  if (!data || !Array.isArray(data.quits) || !data.profile) throw new Error('This file is not a Renuvia backup.');
  replaceState({ ...data, setupDone: true });
}

/* ---------- quits ---------- */
export const quitStart = (q) => parseLocal(q.start);
export const quitElapsed = (q, now = Date.now()) => Math.max(0, now - quitStart(q).getTime());
// Cost can be entered per week or per month (q.costPer); it's always kept as a monthly figure (q.monthly)
export const WEEKS_PER_MONTH = 52 / 12;
export const toMonthly = (v, per) => (per === 'week' ? v * WEEKS_PER_MONTH : v);
const r2 = (v) => Math.round(v * 100) / 100;
// The amount to show in the cost box for the unit it was entered in
export const costInput = (q) => { const m = q?.monthly || 0; if (!m) return ''; return String(q.costPer === 'week' ? r2(m / WEEKS_PER_MONTH) : r2(m)); };
// "£15/week" or "£60/month"
export const costText = (q) => (q.costPer === 'week' ? `${money((q.monthly || 0) / WEEKS_PER_MONTH, 0)}/week` : `${money(q.monthly || 0, 0)}/month`);
export const savedFor = (q, ms) => (q.monthly || 0) * (ms / DAY) / MONTH_DAYS;
export function splitDuration(ms) {
  const s = Math.floor(ms / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}
// Money saved by a quit inside a [from, to] window (ms timestamps)
// "I slipped": keep the best run, log the reset (with what set it off), start again from `at`
export function restartQuit(id, { at = new Date(), triggers = [], note = '' } = {}) {
  update((d) => {
    const x = d.quits.find((y) => y.id === id);
    if (!x) return;
    const when = at > new Date() ? new Date() : at;
    const run = Math.max(0, when - quitStart(x));
    x.best = Math.max(x.best || 0, run);
    x.resets = [...(x.resets || []), { from: x.start, to: toLocalInput(when), triggers, note: String(note).slice(0, 280) }];
    x.start = toLocalInput(when);
  });
}
// Every quit-free run added up, so a slip never wipes out what you've saved
export function lifetimeMs(q, now = Date.now()) {
  const past = (q.resets || []).reduce((a, r) => a + Math.max(0, parseLocal(r.to) - parseLocal(r.from)), 0);
  return past + quitElapsed(q, now);
}
export const lifetimeSaved = (q, now = Date.now()) => savedFor(q, lifetimeMs(q, now));
export const bestRun = (q, now = Date.now()) => Math.max(q.best || 0, quitElapsed(q, now));
// Days in a row with a check-in, counting back from today (or yesterday if today isn't done yet)
export function checkinStreak(s, today = new Date()) {
  let d = parseDay(dayKey(today));
  if (!s.checkins[dayKey(d)]?.mood) d = addDays(d, -1);
  let n = 0;
  while (s.checkins[dayKey(d)]?.mood) { n++; d = addDays(d, -1); }
  return n;
}
export function savedInWindow(q, from, to, now = Date.now()) {
  const a = Math.max(from, quitStart(q).getTime());
  const b = Math.min(to, now);
  return b > a ? savedFor(q, b - a) : 0;
}

/* ---------- profile ---------- */
export const latestWeight = (p) => {
  const w = [...(p.weights || [])].sort((a, b) => a.date.localeCompare(b.date));
  return w.length ? w[w.length - 1].kg : null;
};
export function ageOf(p) {
  if (p.dob) {
    const b = parseDay(p.dob), n = new Date();
    let a = n.getFullYear() - b.getFullYear();
    if (n.getMonth() < b.getMonth() || (n.getMonth() === b.getMonth() && n.getDate() < b.getDate())) a--;
    return a;
  }
  return p.age ?? null; // older data stored age directly
}
export const bmi = (kg, cm) => (kg && cm ? kg / Math.pow(cm / 100, 2) : null);
export function bmiBand(v) {
  if (v == null) return { label: '—', tone: 'muted' };
  if (v < 18.5) return { label: 'Below healthy range', tone: 'warn' };
  if (v < 25) return { label: 'Healthy range', tone: 'good' };
  if (v < 30) return { label: 'Above healthy range', tone: 'warn' };
  return { label: 'Well above healthy range', tone: 'bad' };
}

/* ---------- goals ---------- */
export function goalWindow(g) {
  // "Until the end of 2027": counts from the day it was added (or 1 Jan 2027 if added later)
  if (g.period === '2027') {
    const ny = parseDay('2027-01-01');
    const from = g.start ? parseDay(g.start) : ny;
    return { start: from < ny ? from : ny, end: parseDay('2027-12-31') };
  }
  return { start: parseDay(g.start || dayKey()), end: parseDay(g.end || '2027-12-31') };
}
const inWindow = (k, w) => { const d = parseDay(k); return d >= w.start && d <= w.end; };

// A habit can be set to certain days of the week (g.days, Monday 0 to Sunday 6, like Nudges). It only shows in the
// check-in and on Home on those days (or if it was ticked that day anyway). No days set = any day.
export const habitOn = (g, d = new Date()) => !g.days?.length || g.days.length >= 7 || g.days.includes((d.getDay() + 6) % 7);
export const habitShows = (g, key) => habitOn(g, parseDay(key)) || (g.ticks || []).includes(key);
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const habitDaysText = (g) => (g.days?.length && g.days.length < 7 ? g.days.slice().sort().map((i) => WEEKDAYS[i]).join(', ') : '');

/* ---------- gym goals follow the workout plan ---------- */
// A gym goal (g.gym) takes its days from Fitness → This week → Plan your week: 3 days planned is "Gym 3× a week".
// Days picked in the goal go into the plan; finishing a workout ticks that day.
export const isGymGoal = (g) => g?.type === 'habit' && !!g.gym;
export const looksGym = (name) => /\b(gym|workouts?|train|training|lift|lifting|weights)\b/i.test(name || '');
export const planDays = (s) => [...new Set((s.fitness?.routines || []).flatMap((r) => r.days || []))].sort();
export const gymName = (n) => (n >= 7 ? 'Gym every day' : `Gym ${n}× a week`);
const GYM_AUTO_NAME = /^Gym (\d× a week|every day)$/;
export function syncGym(d) {
  const days = planDays(d);
  if (!days.length) return;
  for (const g of d.goals || []) {
    if (!isGymGoal(g)) continue;
    g.days = days.length >= 7 ? [] : days;
    g.perWeek = days.length;
    if (GYM_AUTO_NAME.test(g.name || '')) g.name = gymName(days.length);
  }
}
// Put these days into the workout plan: days not wanted come off every routine, new days go to the routine with the
// fewest days. False if there are no routines to plan (the goal keeps its own days until there are).
export function setPlanDays(d, want) {
  const rs = d.fitness?.routines || [];
  if (!rs.length) return false;
  for (const r of rs) if (r.days?.length) r.days = r.days.filter((i) => want.includes(i));
  for (const i of [...want].sort()) {
    if (rs.some((r) => r.days?.includes(i))) continue;
    const r = rs.reduce((a, b) => ((b.days?.length || 0) < (a.days?.length || 0) ? b : a));
    r.days = [...(r.days || []), i].sort();
  }
  return true;
}
// A workout was saved that day: tick every gym goal
export function gymTick(d, key) {
  for (const g of d.goals || []) if (isGymGoal(g) && !(g.ticks || []).includes(key)) g.ticks = [...(g.ticks || []), key];
}

export function habitStreak(g, today = new Date()) {
  const ticks = new Set(g.ticks || []);
  const per = g.perWeek || 7;
  if (per >= 7) {
    let d = parseDay(dayKey(today));
    if (!ticks.has(dayKey(d))) d = addDays(d, -1);
    let n = 0;
    while (ticks.has(dayKey(d))) { n++; d = addDays(d, -1); }
    return { value: n, unit: n === 1 ? 'day' : 'days' };
  }
  const count = (ws) => { let c = 0; for (let i = 0; i < 7; i++) if (ticks.has(dayKey(addDays(ws, i)))) c++; return c; };
  let ws = weekStart(today);
  let n = count(ws) >= per ? 1 : 0;
  ws = addDays(ws, -7);
  while (count(ws) >= per) { n++; ws = addDays(ws, -7); }
  return { value: n, unit: n === 1 ? 'week' : 'weeks' };
}
export function bestDailyStreak(g) {
  const keys = [...new Set(g.ticks || [])].sort();
  let best = 0, run = 0, prev = null;
  for (const k of keys) {
    const d = parseDay(k);
    run = prev && daysBetween(prev, d) === 1 ? run + 1 : 1;
    best = Math.max(best, run); prev = d;
  }
  return best;
}
export function weekTicks(g, today = new Date()) {
  const ticks = new Set(g.ticks || []);
  const ws = weekStart(today);
  return Array.from({ length: 7 }, (_, i) => { const k = dayKey(addDays(ws, i)); return { key: k, done: ticks.has(k) }; });
}

// Returns { pct (0..1), current, target, label, sub }
export function goalProgress(g, s = state, now = Date.now()) {
  const w = goalWindow(g);
  const winEnd = w.end.getTime() + DAY - 1;
  const totalDays = daysBetween(w.start, w.end) + 1;
  const clamp = (x) => Math.max(0, Math.min(1, x));
  if (g.type === 'habit') {
    const per = g.perWeek || 7;
    // Habits count whole weeks: the week you start in counts from its Monday, so days already done that week count
    const hw = { start: weekStart(w.start), end: w.end };
    const hDays = daysBetween(hw.start, hw.end) + 1;
    const ticks = (g.ticks || []).filter((k) => inWindow(k, hw)).length;
    const need = per >= 7 ? hDays : Math.max(1, Math.round((hDays / 7) * per));
    return { pct: clamp(ticks / need), current: ticks, target: need, label: `${ticks} / ${need}`, sub: per >= 7 ? 'days ticked' : `sessions · ${per}× a week` };
  }
  if (g.type === 'numeric') {
    let current;
    if (g.auto === 'money') {
      const qs = s.quits.filter((q) => !g.quitId || g.quitId === 'all' || q.id === g.quitId);
      current = qs.reduce((a, q) => a + savedInWindow(q, w.start.getTime(), winEnd, now), 0);
    } else if (g.auto === 'weight') {
      current = latestWeight(s.profile) ?? g.startValue ?? 0;
    } else if (g.mode === 'level') {
      const e = [...(g.entries || [])].sort((a, b) => a.date.localeCompare(b.date));
      current = e.length ? e[e.length - 1].value : (g.startValue ?? 0);
    } else {
      current = (g.entries || []).reduce((a, e) => a + Number(e.value || 0), 0);
    }
    const level = g.mode === 'level' || g.auto === 'weight';
    const start = level ? Number(g.startValue ?? 0) : 0;
    const target = Number(g.target || 0);
    const pct = target === start ? (current === target ? 1 : 0) : clamp((current - start) / (target - start));
    const fmt = (v) => (g.unit === '£' ? money(v, v >= 100 ? 0 : 2) : `${+Number(v).toFixed(1)}${g.unit ? ' ' + g.unit : ''}`);
    return { pct, current, target, label: `${fmt(current)} / ${fmt(target)}`, sub: level ? `from ${fmt(start)}` : 'so far' };
  }
  if (g.type === 'quit') {
    const q = s.quits.find((x) => x.id === g.quitId) || s.quits[0];
    if (!q) return { pct: 0, current: 0, target: totalDays, label: 'No counter', sub: 'add one in Profile' };
    // Days you were already quit before adding the goal count too
    const from = quitWindowStart(g, q);
    const total = daysBetween(from, w.end) + 1;
    const a = Math.max(from.getTime(), quitStart(q).getTime());
    const b = Math.min(winEnd, now);
    const days = b > a ? Math.floor((b - a) / DAY) : 0;
    return { pct: clamp(days / total), current: days, target: total, label: `${days} / ${total} days`, sub: `${q.label} free` };
  }
  // milestone
  return { pct: g.done ? 1 : 0, current: g.done ? 1 : 0, target: 1, label: g.done ? 'Done' : 'Not yet', sub: g.done && g.doneDate ? `on ${fmtDate(g.doneDate)}` : 'one-off' };
}

// A "stay quit" goal starts from your quit date if that was before the goal's own start
export function quitWindowStart(g, q) {
  const w = goalWindow(g);
  if (!q || g.period !== '2027') return w.start;
  const qd = parseDay(dayKey(quitStart(q)));
  return qd < w.start ? qd : w.start;
}
export const isGoalDone = (g, s) => goalProgress(g, s).pct >= 1;
// Goals whose window hasn't begun yet (e.g. "all of 2027" before 1 Jan)
export const goalStartsLater = (g, now = new Date()) => goalWindow(g).start > parseDay(dayKey(now));
