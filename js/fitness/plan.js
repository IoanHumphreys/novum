// The date rules behind Nudges and planned workouts, with nothing on screen, so they can be tested on their own
// (test/plan.test.mjs). Days of the week are Monday first (0) to Sunday (6) everywhere here.
import * as S from '../store.js';
// (its own two small helpers rather than data.js, so Home can use this without loading the exercise library)
const history = (s) => [...(s.fitness?.workouts || [])].sort((a, b) => b.start - a.start);
// Workouts in the week starting at that Monday (a week is 7 calendar days, so the clock change is handled)
const weekWorkouts = (s, weekStartMs) => {
  const end = S.addDays(new Date(weekStartMs), 7).getTime();
  return (s.fitness?.workouts || []).filter((w) => w.start >= weekStartMs && w.start < end);
};

export const weekday = (d = new Date()) => (d.getDay() + 6) % 7;
const nowMin = (d = new Date()) => d.getHours() * 60 + d.getMinutes();
export const toMin = (hm) => { const [h, m] = String(hm).split(':').map(Number); return (h || 0) * 60 + (m || 0); };
// '16:00' → '4pm', '09:30' → '9:30am'
export const fmtTime = (hm) => { const [h, m] = String(hm).split(':').map(Number); const ap = h < 12 ? 'am' : 'pm'; const h12 = h % 12 || 12; return m ? `${h12}:${String(m).padStart(2, '0')}${ap}` : `${h12}${ap}`; };
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/* ---------- nudges ---------- */
export const isToday = (n, d = new Date()) => !n.days?.length || n.days.includes(weekday(d));
// Ticks wanted a day: one per time (one if there's no set time)
export const goalOf = (n) => Math.max(1, n.times?.length || 0);
export const doneOf = (n, d = new Date()) => Math.min(goalOf(n), n.log?.[S.dayKey(d)] || 0);
// Ticks owed so far today: one for each time that has passed (a nudge with no time counts from the morning)
export function dueOf(n, d = new Date()) {
  if (!isToday(n, d)) return 0;
  const passed = n.times?.length ? n.times.filter((t) => toMin(t) <= nowMin(d)).length : 1;
  return Math.max(0, passed - doneOf(n, d));
}
/* ---------- a nudge and the habit it counts towards ---------- */
// Words that say what it is ("water", "creatine"), not how ("drink", "take", "daily", numbers)
const FILLER = new Set(['drink', 'drinks', 'take', 'have', 'had', 'daily', 'every', 'each', 'with', 'your', 'some', 'more', 'than', 'litre', 'litres', 'liter', 'liters', 'glass', 'glasses', 'times', 'today', 'morning', 'night', 'evening', 'least', 'before', 'after', 'a', 'an', 'the', 'of', 'my', 'and', 'to', 'at', 'per', 'day', 'days']);
const words = (t) => String(t || '').toLowerCase().match(/[a-z]+/g)?.filter((w) => w.length > 2 && !FILLER.has(w)).map((w) => w.replace(/s$/, '')) || [];
// The habit a nudge counts towards: the one picked in the editor, or else the only habit whose name shares a word
// with the nudge's ("Drink water" and "Drink 2 litres of water"). '' if none, or if it isn't clear which.
export function linkedHabit(goals, n) {
  const habits = (goals || []).filter((g) => g.type === 'habit');
  if (n.habit === 'none') return null;
  if (n.habit) return habits.find((g) => g.id === n.habit) || null;
  const mine = new Set(words(n.name));
  if (!mine.size) return null;
  const hits = habits.filter((g) => words(g.name).some((w) => mine.has(w)));
  return hits.length === 1 ? hits[0] : null;
}

/* ---------- habits (Goals & Habits) on the Nudges screen ---------- */
// The habits Home shows today (set days, or ticked anyway)
export const habitsToday = (s, d = new Date()) => (s.goals || []).filter((g) => g.type === 'habit' && S.habitShows(g, S.dayKey(d)));
export const habitDone = (g, d = new Date()) => (g.ticks || []).includes(S.dayKey(d));
// A habit's reminder: its own time, or the one shared habit reminder ('' = none)
export const habitAt = (s, g) => (/^\d{2}:\d{2}$/.test(g.remindAt || '') ? g.remindAt : s.notifyPrefs?.habits === false ? '' : (s.notifyPrefs?.habitsAt || '18:00'));
// Weekly habits (3× a week) that already have this week's ticks aren't owed today
const weekMet = (g, d) => {
  if ((g.perWeek || 7) >= 7) return false;
  const mon = S.dayKey(S.addDays(d, -weekday(d)));
  return (g.ticks || []).filter((k) => k >= mon && k <= S.dayKey(d)).length >= g.perWeek;
};
// Owed now: not ticked today, and its reminder time has passed (no reminder: owed from the morning)
export const habitDue = (s, g, d = new Date()) => !habitDone(g, d) && !weekMet(g, d) && (() => { const at = habitAt(s, g); return !at || toMin(at) <= nowMin(d); })();
export const habitsLeft = (s, d = new Date()) => habitsToday(s, d).filter((g) => !habitDone(g, d) && !weekMet(g, d)).length;
// The number on the Nudges button: nudge ticks owed plus habits owed
export const dueCount = (s, d = new Date()) => (s.fitness?.nudges || []).reduce((a, n) => a + dueOf(n, d), 0)
  + habitsToday(s, d).filter((g) => habitDue(s, g, d)).length;
export const nextTime = (n, d = new Date()) => (n.times || []).slice().sort().find((t) => toMin(t) > nowMin(d));
export const daysText = (n) => (!n.days?.length || n.days.length === 7 ? 'Every day'
  : n.days.length === 5 && [0, 1, 2, 3, 4].every((i) => n.days.includes(i)) ? 'Weekdays'
    : n.days.length === 2 && n.days.includes(5) && n.days.includes(6) ? 'Weekends' : n.days.slice().sort().map((i) => DAYS[i]).join(', '));

/* ---------- planned workouts ---------- */
const lastDone = (s, r) => Math.max(0, ...history(s).filter((w) => w.rid === r.id).map((w) => w.start));
const trainedOn = (s, k) => (s.fitness?.workouts || []).some((w) => S.dayKey(new Date(w.start)) === k);
export const isPlanned = (s) => (s.fitness?.routines || []).some((r) => r.days?.length);

// Workouts still to come this week (today to Sunday): [{ k: 'YYYY-MM-DD', i: weekday, r: routine, planned }]
// Routines with planned days (r.days) set the plan. With none planned, it suggests the rest of the week from your
// usual number of workouts (last 4 weeks, 3 if there's no history), routines in rotation.
export function upcoming(s, now = Date.now()) {
  const rs = s.fitness?.routines || [];
  if (!rs.length) return [];
  const ws0 = S.weekStart(new Date(now));
  const ws = ws0.getTime();
  const todayI = weekday(new Date(now));
  const keyOf = (i) => S.dayKey(S.addDays(ws0, i));
  const open = [];
  for (let i = todayI; i < 7; i++) if (!trainedOn(s, keyOf(i))) open.push(i);
  if (isPlanned(s)) return open.flatMap((i) => rs.filter((r) => r.days?.includes(i)).map((r) => ({ k: keyOf(i), i, r, planned: true })));
  const weekCount = (start) => weekWorkouts(s, start).length;
  const weeks = [1, 2, 3, 4].map((n) => weekCount(S.weekStart(S.addDays(ws0, -7 * n)).getTime()));
  const usual = weeks.some(Boolean) ? Math.max(1, Math.min(6, Math.round(weeks.reduce((a, b) => a + b, 0) / 4))) : 3;
  const left = Math.min(open.length, usual - weekCount(ws));
  if (left <= 0) return [];
  // Spread the sessions over the days left (today first), with rest days between when there's room
  const step = open.length / left;
  const pick = Array.from({ length: left }, (_, j) => open[Math.floor(j * step)]);
  const order = [...rs].sort((a, b) => lastDone(s, a) - lastDone(s, b));
  return pick.map((i, j) => ({ k: keyOf(i), i, r: order[j % order.length], planned: false }));
}

// The next workout for the Fitness and Home cards: { r, k, today } or null.
// Planned: the next planned day from today on (up to 2 weeks ahead, skipping today once you've trained).
// Not planned: the routine done longest ago, for today.
export function nextUp(s, now = Date.now()) {
  const rs = s.fitness?.routines || [];
  if (!rs.length) return null;
  const today = S.dayKey(new Date(now));
  if (isPlanned(s)) {
    for (let n = 0; n < 14; n++) {
      const d = S.addDays(new Date(now), n);
      const k = S.dayKey(d);
      if (n === 0 && trainedOn(s, k)) continue;
      const r = rs.find((x) => x.days?.includes(weekday(d)));
      if (r) return { r, k, today: k === today };
    }
    return null;
  }
  return { r: [...rs].sort((a, b) => lastDone(s, a) - lastDone(s, b))[0], k: today, today: true };
}
// "Up next" today, "Tomorrow", or the day and date: "Thursday 10 Dec" ("Thu 10 Dec" when short)
export function whenText(k, now = Date.now(), short = false) {
  const d = S.daysBetween(new Date(now), S.parseDay(k));
  return d <= 0 ? 'Up next' : d === 1 ? 'Tomorrow' : S.fmtDate(S.parseDay(k), { weekday: short ? 'short' : 'long', day: 'numeric', month: 'short' }).replace(',', '');
}

// Planned days earlier this week with no workout: [{ k, i, r }] (shown gently in This week)
export function missed(s, now = Date.now()) {
  if (!isPlanned(s)) return [];
  const ws0 = S.weekStart(new Date(now));
  const out = [];
  for (let i = 0; i < weekday(new Date(now)); i++) {
    const k = S.dayKey(S.addDays(ws0, i));
    if (trainedOn(s, k)) continue;
    for (const r of s.fitness.routines.filter((x) => x.days?.includes(i))) out.push({ k, i, r });
  }
  return out;
}
