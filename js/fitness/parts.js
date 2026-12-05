// Small building blocks shared by the Fitness screens: the summary tile, week strip, stat row,
// routine card and workout row. Each screen in js/fitness/ is put together from these.
import * as S from '../store.js';
import { html, Icon } from '../ui.js';
import { exById, history, workoutStats, weekWorkouts, MUSCLES } from './data.js';
import { MuscleMap } from './body.js';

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
    <b class="fx-tile-v">${typeof value === 'string' ? value.replace(/(^|\s)([a-z])/g, (m, a, b) => a + b.toUpperCase()) : value}</b>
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

// days: from weekData; plan: optional upcoming() list, whose days get a green ring; missed: planned days already
// gone with no workout (plan.js missed()), a faint dashed ring
export const WeekStrip = ({ days, plan = [], missed = [] }) => html`<div class="fx-days">${days.map((d, i) => {
  const cls = d.on ? 'on' : plan.some((p) => p.k === d.k) ? 'plan' : missed.some((m) => m.k === d.k) ? 'missed' : '';
  return html`<span key=${d.k} class="${cls} ${d.today ? 'today' : ''}"><i>${d.on ? Icon.check() : ''}</i><small>${'MTWTFSS'[i]}</small></span>`;
})}</div>`;

// Workouts still to come this week: the rules are in plan.js (tested there)
export { upcoming } from './plan.js';

// A row of numbers: [{ n, l }]
export const StatRow = ({ items }) => html`<div class="fx-wstats" style=${`--n:${items.length}`}>${items.map((x) => html`<div key=${x.l}><b>${x.n}</b><span>${x.l}</span></div>`)}</div>`;

// What a routine works: sets per muscle (the main muscle a full set, helpers half), a 0..1 heat for the body diagram,
// the main muscles and the helpers by name, and a rough time (about 2.5 minutes a set with rests, plus 5 to warm up)
export function routineInfo(r, s) {
  const per = {}, main = {};
  for (const e of r.ex || []) {
    const x = exById(e.x, s);
    if (!x?.m) continue;
    const n = Number(e.sets) || 3;
    per[x.m] = (per[x.m] || 0) + n; main[x.m] = (main[x.m] || 0) + n;
    for (const m of x.s || []) per[m] = (per[m] || 0) + n / 2;
  }
  const top = Math.max(1, ...Object.values(per));
  const heat = Object.fromEntries(Object.entries(per).map(([m, v]) => [m, Math.max(0.3, Math.min(1, v / top))]));
  const byMain = Object.keys(main).sort((p, q) => main[q] - main[p]);
  const helpers = Object.keys(per).filter((m) => !main[m]).sort((p, q) => per[q] - per[p]);
  const names = (list) => list.map((m) => MUSCLES[m] || m);
  const sets = (r.ex || []).reduce((t, e) => t + (Number(e.sets) || 3), 0);
  return { per, heat, main: names(byMain.slice(0, 3)), also: names([...byMain.slice(3), ...helpers].slice(0, 3)), sets, mins: Math.max(10, Math.round((sets * 2.5 + 5) / 5) * 5) };
}
const DAY3 = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const daysOf = (r) => (r.days?.length ? r.days.slice().sort().map((i) => DAY3[i]).join(', ') : '');
// Play: a triangle with rounded corners (a thick round-joined outline in the same colour)
export const PLAY = () => html`<svg class="ic play-ic" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round" aria-hidden="true"><path d="M9 6.8v10.4l8.2-5.2z" /></svg>`;

// A saved routine: its own small body diagram, the main muscles, its days and when you last did it, and a Start button
export function RoutineCard({ r, s, now, onOpen, onStart, busy }) {
  const last = history(s).find((w) => w.rid === r.id);
  const info = routineInfo(r, s);
  const when = last ? `last done ${ago(last.start, now).toLowerCase()}` : 'not done yet';
  return html`<div class="card fx-routine">
    <button class="fx-routine-main" aria-label=${`Open ${r.name}`} onClick=${onOpen}>
      <span class="fx-routine-map" aria-hidden="true"><${MuscleMap} heat=${info.heat} height=${64} labels=${false} /></span>
      <span class="fx-routine-txt">
        <b>${r.name}</b>
        <span>${info.main.join(', ') || plural(r.ex.length, 'exercise')}</span>
        <small>${daysOf(r) ? `${daysOf(r)} · ` : ''}${when}</small>
      </span>
    </button>
    <button class="fx-routine-go" aria-label=${`Start ${r.name}`} disabled=${busy} onClick=${onStart}>${PLAY()}</button>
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
