// Numbers for the fitness Progress screen: training per week or month, sets per muscle, and pace over time.
// Pure maths on s.fitness (no screen code), so it can be tested on its own.
import { exById, workoutStats } from './data.js';
import { kindOf } from './geo.js';

const DAY = 864e5;
export const RANGES = [{ value: '1m', label: '1M' }, { value: '3m', label: '3M' }, { value: '1y', label: '1Y' }, { value: 'all', label: 'All' }];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const mondayOf = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); };
const monthOf = (t) => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), 1).getTime(); };
const nextMonth = (t) => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth() + 1, 1).getTime(); };

const finished = (s) => (s.fitness?.workouts || []).filter((w) => w.end);
const cardio = (s) => s.fitness?.cardio || [];

// The buckets a range is split into: weeks for 1M and 3M, months for 1Y; All picks whichever fits
export function bucketsFor(s, range, now = Date.now()) {
  const first = Math.min(now, ...finished(s).map((w) => w.start), ...cardio(s).map((c) => c.start));
  let from, unit;
  if (range === '1m') { from = mondayOf(now - 27 * DAY); unit = 'week'; }
  else if (range === '3m') { from = mondayOf(now - 12 * 7 * DAY); unit = 'week'; }
  else if (range === '1y') { from = monthOf(new Date(new Date(now).getFullYear(), new Date(now).getMonth() - 11, 1).getTime()); unit = 'month'; }
  else { unit = now - first > 120 * DAY ? 'month' : 'week'; from = unit === 'month' ? monthOf(first) : mondayOf(Math.min(first, now - 27 * DAY)); }
  const out = [];
  for (let t = from; t <= now; t = unit === 'week' ? t + 7 * DAY : nextMonth(t)) {
    const end = unit === 'week' ? t + 7 * DAY : nextMonth(t);
    const d = new Date(t);
    out.push({ start: t, end, label: unit === 'week' ? `${d.getDate()} ${MONTHS[d.getMonth()]}` : MONTHS[d.getMonth()], sessions: 0, workouts: 0, cardio: 0, sets: 0, volume: 0, m: 0, mins: 0 });
  }
  return { from, unit, list: out };
}

// Training per bucket, plus totals for the whole range
export function training(s, range, now = Date.now()) {
  const b = bucketsFor(s, range, now);
  const find = (t) => b.list.find((x) => t >= x.start && t < x.end);
  for (const w of finished(s)) {
    const x = find(w.start); if (!x) continue;
    const st = workoutStats(w, s);
    x.sessions++; x.workouts++; x.sets += st.sets; x.volume += st.volume; x.mins += st.mins;
  }
  for (const c of cardio(s)) {
    const x = find(c.start); if (!x) continue;
    x.sessions++; x.cardio++; x.m += c.m || 0; x.mins += Math.round((c.secs || 0) / 60);
  }
  const total = b.list.reduce((a, x) => ({ sessions: a.sessions + x.sessions, workouts: a.workouts + x.workouts, cardio: a.cardio + x.cardio, sets: a.sets + x.sets, volume: a.volume + x.volume, m: a.m + x.m, mins: a.mins + x.mins }),
    { sessions: 0, workouts: 0, cardio: 0, sets: 0, volume: 0, m: 0, mins: 0 });
  return { ...b, total };
}

// Sets per muscle in the range: the main muscle counts 1 per set, helpers count half
export function muscleSets(s, from, now = Date.now()) {
  const per = {};
  for (const w of finished(s)) {
    if (w.start < from || w.start > now) continue;
    for (const e of w.ex) {
      const x = exById(e.x, s);
      const n = e.sets.filter((y) => y.d && !y.w).length;
      if (!n || !x?.m) continue;
      per[x.m] = (per[x.m] || 0) + n;
      for (const m of x.s || []) per[m] = (per[m] || 0) + n / 2;
    }
  }
  return per;
}
// The same by group (Chest, Back, …), biggest first, and a 0..1 heat for the body diagram
export function balance(per, groups) {
  const g = groups.map((G) => ({ id: G.id, label: G.label, sets: Math.round(G.m.reduce((a, m) => a + (per[m] || 0), 0)) })).sort((a, b) => b.sets - a.sets);
  const top = Math.max(1, ...Object.values(per));
  const heat = Object.fromEntries(Object.entries(per).map(([m, v]) => [m, Math.min(1, v / top)]));
  const max = Math.max(0, ...g.map((x) => x.sets));
  // Groups that get less than a quarter of the most-trained one's sets
  const low = max ? g.filter((x) => x.sets < max * 0.25).map((x) => x.label) : [];
  return { groups: g, heat, low };
}

// Runs (or walks, rides) in the range with their pace in seconds per unit, oldest first.
// Very short ones (under 400 m) are left out: their pace jumps about too much to be useful.
export function paceTrend(s, kind, from, unitM, now = Date.now()) {
  const list = cardio(s).filter((c) => c.kind === kind && c.start >= from && c.start <= now && c.m >= 400 && c.secs > 0)
    .sort((a, b) => a.start - b.start)
    .map((c) => ({ id: c.id, at: c.start, m: c.m, secs: c.secs, pace: c.secs / (c.m / unitM) }));
  if (!list.length) return { list, best: null, change: null };
  const best = list.reduce((a, x) => (x.pace < a.pace ? x : a));
  // First third against the latest third (needs at least 4 sessions to mean anything)
  let change = null;
  if (list.length >= 4) {
    const k = Math.max(1, Math.floor(list.length / 3));
    const avg = (xs) => xs.reduce((a, x) => a + x.pace, 0) / xs.length;
    change = { from: avg(list.slice(0, k)), to: avg(list.slice(-k)) };
  }
  return { list, best, change };
}
// Kinds of cardio that have at least one session long enough to chart
export const paceKinds = (s) => ['run', 'walk', 'ride'].filter((k) => cardio(s).some((c) => c.kind === k && c.m >= 400)).map((k) => ({ k, ...kindOf(k) }));
