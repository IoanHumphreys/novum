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

// Runs, walks and rides in the week starting at weekStartMs
const cardioIn = (s, ws) => (s.fitness?.cardio || []).filter((c) => c.start >= ws && c.start < ws + 7 * DAY);

// This week's numbers, Monday first. list = lifting workouts, cardio = runs, walks and rides.
export function weekData(s, now = Date.now()) {
  const ws = S.weekStart(new Date(now)).getTime();
  const list = weekWorkouts(s, ws);
  const cardio = cardioIn(s, ws);
  const t = list.reduce((a, w) => { const x = workoutStats(w, s); return { sets: a.sets + x.sets, mins: a.mins + x.mins, volume: a.volume + x.volume }; }, { sets: 0, mins: 0, volume: 0 });
  t.mins += cardio.reduce((a, c) => a + Math.round(c.secs / 60), 0);
  const starts = [...list, ...cardio].map((w) => S.dayKey(new Date(w.start)));
  const days = Array.from({ length: 7 }, (_, i) => { const k = S.dayKey(new Date(ws + i * DAY)); return { k, on: starts.includes(k), today: k === S.dayKey(new Date(now)) }; });
  // Weeks in a row with any training (this week counts once it has some)
  const any = (w) => weekWorkouts(s, w).length + cardioIn(s, w).length;
  let streak = 0;
  for (let w = starts.length ? ws : ws - 7 * DAY; any(w); w -= 7 * DAY) streak++;
  return { list, cardio, days, streak, ...t };
}

export const WeekStrip = ({ days }) => html`<div class="fx-days">${days.map((d, i) => html`<span key=${d.k} class="${d.on ? 'on' : ''} ${d.today ? 'today' : ''}"><i>${d.on ? Icon.check() : ''}</i><small>${'MTWTFSS'[i]}</small></span>`)}</div>`;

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
    <span class="row-main"><span class="row-title">${w.name}${w.ex.some((e) => e.sets.some((x) => x.pb)) ? ' 🏆' : ''}</span>
      <span class="row-sub">${ago(w.start, now)} · ${st.mins} min · ${plural(st.sets, 'set')}${st.volume ? ` · ${volText(st.volume)}` : ''}</span></span>
    <span class="row-chev">${Icon.chevron()}</span>
  </button>`;
}
