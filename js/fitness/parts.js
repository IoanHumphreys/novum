// Small building blocks shared by the Fitness screens: the summary tile, week strip, stat row,
// routine card and workout row. Each screen in js/fitness/ is put together from these.
import * as S from '../store.js';
import { html, Icon } from '../ui.js';
import { exById, history, workoutStats, weekWorkouts } from './data.js';

const DAY = 864e5;
export const ago = (t, now = Date.now()) => {
  const d = S.daysBetween(new Date(t), new Date(now));
  return d === 0 ? 'Today' : d === 1 ? 'Yesterday' : d < 7 ? `${d} days ago` : S.fmtDate(new Date(t), { day: 'numeric', month: 'short' });
};
export const volText = (v) => (v >= 1000 ? `${(v / 1000).toFixed(1)} t` : `${Math.round(v)} kg`);
export const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

// A summary tile on the Fitness tab: icon, title, one big value, a line under it. Tap to open its screen.
export function Tile({ icon, color, title, value, sub, onClick, wide }) {
  return html`<button class="card fx-tile tap ${wide ? 'wide' : ''}" onClick=${onClick}>
    <span class="fx-tile-top"><span class="row-ic tinted" style=${`--c:${color}`}>${icon}</span><span class="row-chev">${Icon.chevron()}</span></span>
    <span class="fx-tile-t">${title}</span>
    <b class="fx-tile-v">${value}</b>
    <span class="fx-tile-s">${sub}</span>
  </button>`;
}

// This week's numbers, Monday first
export function weekData(s, now = Date.now()) {
  const ws = S.weekStart(new Date(now)).getTime();
  const list = weekWorkouts(s, ws);
  const t = list.reduce((a, w) => { const x = workoutStats(w, s); return { sets: a.sets + x.sets, mins: a.mins + x.mins, volume: a.volume + x.volume }; }, { sets: 0, mins: 0, volume: 0 });
  const days = Array.from({ length: 7 }, (_, i) => { const k = S.dayKey(new Date(ws + i * DAY)); return { k, on: list.some((w) => S.dayKey(new Date(w.start)) === k), today: k === S.dayKey(new Date(now)) }; });
  // Weeks in a row with a workout (this week counts once it has one)
  let streak = 0;
  for (let w = list.length ? ws : ws - 7 * DAY; weekWorkouts(s, w).length; w -= 7 * DAY) streak++;
  return { list, days, streak, ...t };
}

// days: from weekData; plan: optional upcoming() list, whose days get a dashed ring
export const WeekStrip = ({ days, plan = [] }) => html`<div class="fx-days">${days.map((d, i) => html`<span key=${d.k} class="${d.on ? 'on' : ''} ${d.today ? 'today' : ''} ${!d.on && plan.some((p) => p.k === d.k) ? 'plan' : ''}"><i>${d.on ? Icon.check() : ''}</i><small>${'MTWTFSS'[i]}</small></span>`)}</div>`;

// Workouts still to come this week (today to Sunday): [{ k: 'YYYY-MM-DD', i: weekday 0-6, r: routine, planned }]
// Routines with planned days (r.days, Monday first) set the plan. With none planned, it suggests the rest of
// the week from your usual number of workouts (last 4 weeks, 3 if there's no history), routines in rotation.
export function upcoming(s, now = Date.now()) {
  const rs = s.fitness?.routines || [];
  if (!rs.length) return [];
  const ws0 = S.weekStart(new Date(now));
  const ws = ws0.getTime();
  const todayI = (new Date(now).getDay() + 6) % 7;
  const done = new Set(weekWorkouts(s, ws).map((w) => S.dayKey(new Date(w.start))));
  const keyOf = (i) => S.dayKey(S.addDays(ws0, i));
  const open = [];
  for (let i = todayI; i < 7; i++) if (!done.has(keyOf(i))) open.push(i);
  if (rs.some((r) => r.days?.length)) {
    return open.flatMap((i) => rs.filter((r) => r.days?.includes(i)).map((r) => ({ k: keyOf(i), i, r, planned: true })));
  }
  const weeks = [1, 2, 3, 4].map((n) => weekWorkouts(s, ws - n * 7 * DAY).length);
  const usual = weeks.some(Boolean) ? Math.max(1, Math.min(6, Math.round(weeks.reduce((a, b) => a + b, 0) / 4))) : 3;
  const left = Math.min(open.length, usual - weekWorkouts(s, ws).length);
  if (left <= 0) return [];
  // Spread the sessions out over the days left (today first), with rest days between when there's room
  const step = open.length / left;
  const pick = Array.from({ length: left }, (_, j) => open[Math.floor(j * step)]);
  const last = (r) => Math.max(0, ...history(s).filter((w) => w.rid === r.id).map((w) => w.start));
  const order = [...rs].sort((a, b) => last(a) - last(b));
  return pick.map((i, j) => ({ k: keyOf(i), i, r: order[j % order.length], planned: false }));
}

// A row of numbers: [{ n, l }]
export const StatRow = ({ items }) => html`<div class="fx-wstats" style=${`--n:${items.length}`}>${items.map((x) => html`<div key=${x.l}><b>${x.n}</b><span>${x.l}</span></div>`)}</div>`;

// A saved routine with its exercises and a Start button
export function RoutineCard({ r, s, now, onOpen, onStart, busy }) {
  const last = history(s).find((w) => w.rid === r.id);
  return html`<div class="card fx-routine">
    <button class="fx-routine-main" onClick=${onOpen}>
      <b>${r.name}</b>
      <span>${r.ex.map((e) => exById(e.x, s).n).join(' · ')}</span>
      <small>${last ? `Last done ${ago(last.start, now).toLowerCase()}` : 'Not done yet'}</small>
    </button>
    <button class="btn btn-tinted sm" disabled=${busy} onClick=${onStart}>Start</button>
  </div>`;
}

// One finished workout in a list
export function WorkoutRow({ w, s, now, onClick }) {
  const st = workoutStats(w, s);
  return html`<button class="row tap" onClick=${onClick}>
    <span class="row-ic tinted" style="--c:#30D158">${Icon.check()}</span>
    <span class="row-main"><span class="row-title">${w.name}${w.ex.some((e) => e.sets.some((x) => x.pb)) ? html`<span class="pb-tag">Best</span>` : ""}</span>
      <span class="row-sub">${ago(w.start, now)} · ${st.mins} min · ${plural(st.sets, 'set')}${st.volume ? ` · ${volText(st.volume)}` : ''}</span></span>
    <span class="row-chev">${Icon.chevron()}</span>
  </button>`;
}
