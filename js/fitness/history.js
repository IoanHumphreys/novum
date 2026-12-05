// Screens for workouts you've done: this week, all workouts, and one workout's sets.
import { useState, useEffect } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import { html, haptic, Icon, openSheet, SheetBar, Group, toast } from '../ui.js';
import { confirmSheet } from '../shared.js';
import { exById, history, workoutStats, setText } from './data.js';
import { WeekStrip, StatRow, WorkoutRow, weekData, volText, plural, upcoming } from './parts.js';
import { missed } from './plan.js';
import { startWorkout } from './logger.js';
import { ExIcon } from './library.js';

function useApp() { const [s, setS] = useState(S.getState()); useEffect(() => S.subscribe(setS), []); return s; }

/* ---------- this week ---------- */
export function openWeek() { openSheet((close) => html`<${Week} close=${close} />`, { tall: true }); }
function Week({ close }) {
  const s = useApp();
  const now = Date.now();
  const wk = weekData(s, now);
  const next = upcoming(s, now);
  const gone = missed(s, now);
  const planned = s.fitness.routines.some((r) => r.days?.length);
  const dayName = (k) => { const d = S.daysBetween(new Date(now), S.parseDay(k)); return d === 0 ? 'Today' : d === 1 ? 'Tomorrow' : S.fmtDate(S.parseDay(k), { weekday: 'long' }); };
  return html`
    <${SheetBar} title="This week" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <div class="card fx-week">
        <${WeekStrip} days=${wk.days} plan=${next} missed=${gone} />
        <${StatRow} items=${[{ n: wk.list.length, l: wk.list.length === 1 ? 'workout' : 'workouts' }, { n: wk.sets, l: 'sets' }, { n: wk.mins, l: wk.mins === 1 ? 'minute' : 'minutes' }, { n: volText(wk.volume), l: 'lifted' }]} />
      </div>
      ${wk.streak > 0 && html`<p class="muted center">${plural(wk.streak, 'week')} in a row with a workout</p>`}
      ${s.fitness.routines.length > 0 && html`<${Group} header="Coming up"
        footer=${gone.length ? `Missed ${gone.length === 1 ? `${S.fmtDate(S.parseDay(gone[0].k), { weekday: 'long' })}’s ${gone[0].r.name}` : `${gone.length} planned workouts`} this week? No stress. Pick it up when you can, or move it in your plan.`
          : next.length ? (planned ? 'From the days you planned.' : 'Suggested from how often you usually train. Plan your own days to fix them.') : planned ? 'Nothing else planned this week.' : 'You’ve done your usual for this week.'}>
        ${next.map((u) => html`<div class="row fx-up" key=${u.k + u.r.id}>
          <span class=${`row-ic ${u.planned ? 'tinted' : 'fx-up-sug'}`} style="--c:#30D158">${Icon.calendar()}</span>
          <span class="row-main"><span class="row-title">${u.r.name}</span><span class="row-sub">${dayName(u.k)}${u.planned ? '' : ' · suggested'}</span></span>
          ${u.k === S.dayKey(new Date(now)) && html`<button class="btn btn-tinted sm" disabled=${!!s.fitness.active} onClick=${() => { close(); setTimeout(() => startWorkout(u.r), 350); }}>Start</button>`}
        </div>`)}
        <button class="row tap" onClick=${openPlanner}><span class="row-main"><span class="row-title fx-up-plan">${Icon.pencil()} ${planned ? 'Change Your Plan' : 'Plan Your Week'}</span></span><span class="row-chev">${Icon.chevron()}</span></button>
      <//>`}
      <${Group} header="Done">
        ${wk.list.length ? [...wk.list].sort((a, b) => b.start - a.start).map((w) => html`<${WorkoutRow} key=${w.id} w=${w} s=${s} now=${now} onClick=${() => openWorkout(w.id)} />`)
        : html`<div class="row"><span class="row-main"><span class="row-sub">No workouts yet this week.</span></span></div>`}
      <//>
    </div>`;
}

/* ---------- plan your week: which days each routine is on ---------- */
export function openPlanner() { openSheet((close) => html`<${Planner} close=${close} />`, { tall: true }); }
function Planner({ close }) {
  const s = useApp();
  const toggle = (id, i) => { haptic(6); S.update((d) => { const r = d.fitness.routines.find((x) => x.id === id); if (!r) return; const ds = r.days || []; r.days = (ds.includes(i) ? ds.filter((x) => x !== i) : [...ds, i]).sort(); }); };
  const any = s.fitness.routines.some((r) => r.days?.length);
  return html`<${SheetBar} title="Plan your week" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Tap the days you'll do each routine. They show in This week, and a gym goal follows them. Reminders are in Profile → Notifications.</p>
      ${s.fitness.routines.map((r) => html`<${Group} key=${r.id} header=${r.name}>
        <div class="nudge-days">${'MTWTFSS'.split('').map((l, i) => html`<button key=${i} class=${`nudge-day ${r.days?.includes(i) ? 'on' : ''}`} aria-pressed=${!!r.days?.includes(i)}
          aria-label=${`${r.name} on ${['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][i]}`} onClick=${() => toggle(r.id, i)}>${l}</button>`)}</div>
      <//>`)}
      ${any && html`<button class="fx-discard" onClick=${() => { haptic(); S.update((d) => { d.fitness.routines.forEach((r) => { delete r.days; }); }); toast('Plan cleared. This week goes back to suggestions'); }}>Clear Plan</button>`}
    </div>`;
}

/* ---------- every workout ---------- */
export function openHistory() { openSheet((close) => html`<${All} close=${close} />`, { tall: true }); }
function All({ close }) {
  const s = useApp();
  const now = Date.now();
  const list = history(s);
  return html`<${SheetBar} title="History" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body"><div class="card list">
      ${list.length ? list.map((w) => html`<${WorkoutRow} key=${w.id} w=${w} s=${s} now=${now} onClick=${() => openWorkout(w.id)} />`)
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
    title: 'Delete workout', text: `Delete “${w.name}” from your history? Any bests set in it go too.`, confirm: 'Delete Workout',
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
      <button class="btn btn-primary block" disabled=${!!s.fitness.active} onClick=${() => { close(); setTimeout(() => startWorkout(asRoutine), 350); }}>${Icon.refresh()} Do This Workout Again</button>
      ${!w.rid && html`<button class="btn btn-tinted block" onClick=${save}>Save as a Routine</button>`}
      <button class="btn btn-plain danger block" onClick=${del}>Delete Workout</button>
    </div>`;
}
