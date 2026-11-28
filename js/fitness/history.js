// Screens for workouts you've done: this week, all workouts, and one workout's sets.
import { useState, useEffect } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import { html, haptic, Icon, openSheet, SheetBar, toast } from '../ui.js';
import { confirmSheet } from '../shared.js';
import { exById, history, workoutStats, setText } from './data.js';
import { WeekStrip, StatRow, WorkoutRow, weekData, volText, plural } from './parts.js';
import { startWorkout } from './logger.js';
import { ExIcon } from './library.js';
import { CardioRow, openSession, cardioList } from './cardio.js';
import { unitOf } from './geo.js';

// Lifting workouts and cardio in one list, newest first
const mixed = (ws, cs) => [...ws.map((w) => ({ w, at: w.start })), ...cs.map((c) => ({ c, at: c.start }))].sort((a, b) => b.at - a.at);
const Item = ({ x, s, now }) => (x.w ? html`<${WorkoutRow} key=${x.w.id} w=${x.w} s=${s} now=${now} onClick=${() => openWorkout(x.w.id)} />`
  : html`<${CardioRow} key=${x.c.id} c=${x.c} U=${unitOf(s)} now=${now} onClick=${() => openSession(x.c.id)} />`);

function useApp() { const [s, setS] = useState(S.getState()); useEffect(() => S.subscribe(setS), []); return s; }

/* ---------- this week ---------- */
export function openWeek() { openSheet((close) => html`<${Week} close=${close} />`, { tall: true }); }
function Week({ close }) {
  const s = useApp();
  const now = Date.now();
  const wk = weekData(s, now);
  return html`
    <${SheetBar} title="This week" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-week">
        <${WeekStrip} days=${wk.days} />
        <${StatRow} items=${[{ n: wk.list.length + wk.cardio.length, l: wk.list.length + wk.cardio.length === 1 ? 'session' : 'sessions' }, { n: wk.sets, l: 'sets' }, { n: wk.mins, l: wk.mins === 1 ? 'minute' : 'minutes' }, { n: volText(wk.volume), l: 'lifted' }]} />
      </div>
      ${wk.streak > 0 && html`<p class="muted center">🔥 ${plural(wk.streak, 'week')} in a row with a workout</p>`}
      <div class="card list mt12">
        ${wk.list.length + wk.cardio.length ? mixed(wk.list, wk.cardio).map((x) => html`<${Item} key=${x.w?.id || x.c.id} x=${x} s=${s} now=${now} />`)
        : html`<div class="row"><span class="row-main"><span class="row-sub">No workouts yet this week.</span></span></div>`}
      </div>
    </div>`;
}

/* ---------- every workout ---------- */
export function openHistory() { openSheet((close) => html`<${All} close=${close} />`, { tall: true }); }
function All({ close }) {
  const s = useApp();
  const now = Date.now();
  const list = mixed(history(s), cardioList(s));
  return html`<${SheetBar} title="History" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body"><div class="card list">
      ${list.length ? list.map((x) => html`<${Item} key=${x.w?.id || x.c.id} x=${x} s=${s} now=${now} />`)
      : html`<div class="row"><span class="row-main"><span class="row-sub">Finished workouts show up here.</span></span></div>`}
    </div></div>`;
}

/* ---------- one workout ---------- */
export function openWorkout(id) { openSheet((close) => html`<${Workout} id=${id} close=${close} />`, { tall: true }); }
function Workout({ id, close }) {
  const s = useApp();
  const w = s.fitness.workouts.find((x) => x.id === id);
  if (!w) return null;
  const st = workoutStats(w, s);
  const asRoutine = { id: w.rid, name: w.name, ex: w.ex.map((e) => ({ x: e.x, sets: e.sets.length, reps: '' })) };
  const del = () => confirmSheet({
    title: 'Delete workout', text: `Delete “${w.name}” from your history? Any bests set in it go too.`, confirm: 'Delete workout',
    onConfirm: () => { close(); S.update((d) => { d.fitness.workouts = d.fitness.workouts.filter((x) => x.id !== id); }); toast('Workout deleted'); },
  });
  const save = () => { S.update((d) => { d.fitness.routines.push({ id: S.uid(), name: w.name, ex: asRoutine.ex }); }); haptic(15); toast('Saved as a routine'); };
  return html`
    <${SheetBar} title=${w.name} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center">${S.fmtDate(new Date(w.start), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · ${st.mins} min · ${plural(st.sets, 'set')}${st.volume ? ` · ${volText(st.volume)}` : ''}</p>
      ${w.ex.map((e, i) => {
        const x = exById(e.x, s);
        return html`<div class="card fx-wex" key=${i}>
          <div class="fx-wex-h"><${ExIcon} e=${x} /><b>${x.n}</b></div>
          ${e.sets.map((y, j) => html`<div class="fx-wset ${y.pb ? 'pb' : ''}" key=${j}><span>${j + 1}</span><span>${setText(y, x.t)}</span>${y.pb && html`<span class="pill sm fx-pb">Best</span>`}</div>`)}
        </div>`;
      })}
      <button class="btn btn-primary block" disabled=${!!s.fitness.active} onClick=${() => { close(); setTimeout(() => startWorkout(asRoutine), 350); }}>${Icon.refresh()} Do this workout again</button>
      ${!w.rid && html`<button class="btn btn-tinted block" onClick=${save}>Save as a routine</button>`}
      <button class="btn btn-plain danger block" onClick=${del}>Delete workout</button>
    </div>`;
}
