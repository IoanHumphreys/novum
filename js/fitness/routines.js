// Routines: your saved workouts (start one in a tap), the starter plans to add, and the routine editor.
import { useState, useEffect, useRef } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import { html, haptic, Icon, openSheet, SheetBar, Group, toast, Empty } from '../ui.js';
import { confirmSheet } from '../shared.js';
import { PROGRAMMES, EXERCISES, exById } from './data.js';
import * as A from '../api.js';
import { contextFor, renuOpen } from '../tabs/bot.js';
import * as FitData from './data.js';
import { pickExercises, ExIcon, openExercise } from './library.js';
import { iconFor, lineIcon } from '../goal-icons.js';
import { RoutineCard, routineInfo, daysOf, plural, PLAY } from './parts.js';
import { MuscleMap } from './body.js';
import { nextUp, whenText } from './plan.js';
import { balance } from './stats.js';
import { GROUPS } from './data.js';
import { startWorkout } from './logger.js';

function useApp() { const [s, setS] = useState(S.getState()); useEffect(() => S.subscribe(setS), []); return s; }

/* ---------- your routines ---------- */
export function openRoutines() { openSheet((close) => html`<${Routines} close=${close} />`, { tall: true }); }
function Routines({ close }) {
  const s = useApp();
  const now = Date.now();
  const rs = s.fitness.routines;
  const busy = !!s.fitness.active;
  const start = (r) => { close(); setTimeout(() => startWorkout(r), 350); };
  const next = rs.length ? nextUp(s, now) : null;
  const ni = next && routineInfo(next.r, s);
  // What all your routines cover together, by muscle group (a week of them, once each)
  const all = {};
  for (const r of rs) for (const [m, v] of Object.entries(routineInfo(r, s).per)) all[m] = (all[m] || 0) + v * Math.max(1, r.days?.length || 1);
  const bal = balance(all, GROUPS);
  const maxG = Math.max(1, ...bal.groups.map((g) => g.sets));
  const missing = bal.groups.filter((g) => !g.sets).map((g) => g.label);
  const TIP = { Core: 'planks or hanging raises', Chest: 'push-ups or a bench press', Back: 'rows or pull-ups', Shoulders: 'an overhead press', Arms: 'curls or dips', Legs: 'squats or lunges', Glutes: 'hip thrusts or deadlifts' };
  const canAsk = renuOpen() && !s.bot?.blocked && !(S.ageOf(s.profile) != null && S.ageOf(s.profile) < 18) && !!s.bot?.agreedAt;
  return html`
    <${SheetBar} title="Routines" left=${html`<button class="link" onClick=${() => openRoutineEditor()}>New</button>`} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body rt-page">
      ${next && html`<section class="card ai-card rt-next">
        <span class="ai-k">${lineIcon('sparkles')} Up next · ${next.today ? 'Today' : whenText(next.k, now)}</span>
        <button class="rt-next-main" onClick=${() => openRoutine(next.r.id, start)}>
          <span class="rt-next-map" aria-hidden="true"><${MuscleMap} heat=${ni.heat} height=${100} /></span>
          <span class="rt-next-txt"><b>${next.r.name}</b><span>${ni.main.join(', ')}</span><small>${plural(next.r.ex.length, 'exercise')} · about ${ni.mins} min</small></span>
        </button>
        <button class="btn btn-primary block" disabled=${busy} onClick=${() => start(next.r)}>${PLAY()} Start ${next.r.name}</button>
      </section>`}
      ${rs.length > 0 && html`<section class="card rt-cover">
        <div class="rt-cover-h"><b>${rs.some((r) => r.days?.length) ? 'Your week covers' : 'Your routines cover'}</b><span>${plural(rs.length, 'routine')}</span></div>
        <div class="rt-bars">${bal.groups.map((g) => html`<div class="rt-bar" key=${g.id}><span>${g.label}</span><i><em style=${`width:${Math.max(g.sets ? 6 : 0, Math.round((g.sets / maxG) * 100))}%`}></em></i></div>`)}</div>
        ${missing.length > 0 ? html`<p class="rt-cover-note">Nothing for your ${missing[0].toLowerCase()} yet${missing.length > 1 ? ` (or ${missing.slice(1).join(', ').toLowerCase()})` : ''}. ${TIP[missing[0]] ? `Add ${TIP[missing[0]]} to a routine.` : ''}</p>`
        : bal.low.length > 0 && html`<p class="rt-cover-note soft">Could use more: ${bal.low.join(', ').toLowerCase()}.</p>`}
      </section>`}
      ${rs.length ? html`<h2 class="rt-h">All routines</h2><div class="fx-routines">${rs.map((r) => html`<${RoutineCard} key=${r.id} r=${r} s=${s} now=${now} busy=${busy}
          onOpen=${() => openRoutine(r.id, start)} onStart=${() => start(r)} />`)}</div>`
      : html`<${Empty} icon=${Icon.dumbbell()} color="#30D158" title="No routines yet" text="Save your workouts here and start them in one tap. Add a starter plan or build your own." />`}
      <div class="rt-tiles">
        <button class="card rt-tile tap" onClick=${openProgrammes}>${Icon.doc()}<b>Starter Plans</b><span>Ready-made weeks</span></button>
        <button class="card rt-tile tap" onClick=${() => openRoutineEditor()}>${Icon.plus()}<b>Build a Routine</b><span>Pick your exercises</span></button>
      </div>
      ${canAsk && html`<button class="card ai-card rt-ask tap" onClick=${() => openRoutineEditor()}><span class="ai-k">${lineIcon('sparkles')} Ask Renu to build one</span></button>`}
    </div>`;
}

// Plan a routine for a day of the week (Monday 0 to Sunday 6), the same as in This week
function toggleDay(id, i) { haptic(6); S.update((d) => { const r = d.fitness.routines.find((x) => x.id === id); if (!r) return; const ds = r.days || []; r.days = (ds.includes(i) ? ds.filter((x) => x !== i) : [...ds, i]).sort(); }); }

// One routine's own page: the muscles it works on the body diagram, which days it's on, its exercises, and Start / Edit
export function openRoutine(id, onStart) { openSheet((close) => html`<${RoutinePage} id=${id} close=${close} onStart=${onStart} />`, { tall: true }); }
function RoutinePage({ id, close, onStart }) {
  const s = useApp();
  const r = s.fitness.routines.find((x) => x.id === id);
  if (!r) return html`<${SheetBar} title="Routine" right=${html`<button class="link b" onClick=${close}>Done</button>`} /><div class="sheet-body"><p class="muted center">This routine was deleted.</p></div>`;
  const info = routineInfo(r, s);
  return html`
    <${SheetBar} title=${r.name} left=${html`<button class="link" onClick=${close}>Close</button>`} right=${html`<button class="link b" onClick=${() => openRoutineEditor(r.id)}>Edit</button>`} />
    <div class="sheet-body rt-page">
      <section class="card ai-card rt-body">
        <${MuscleMap} heat=${info.heat} height=${230} />
        ${info.main.length > 0 && html`<p class="rt-key"><i class="on"></i>Main: ${info.main.join(', ')}</p>`}
        ${info.also.length > 0 && html`<p class="rt-key"><i></i>Also: ${info.also.join(', ')}</p>`}
        <p class="rt-meta">${plural(r.ex.length, 'exercise')} · ${plural(info.sets, 'set')} · about ${info.mins} min${daysOf(r) ? ` · ${daysOf(r)}` : ''}</p>
      </section>
      <section class="card rt-days">
        <div class="rt-days-h"><b>Which days</b><span>${daysOf(r) || 'Not planned yet'}</span></div>
        <div class="nudge-days">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((l, i) => html`<button key=${i} type="button" class=${`nudge-day ${r.days?.includes(i) ? 'on' : ''}`} aria-pressed=${!!r.days?.includes(i)}
          aria-label=${['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][i]} onClick=${() => toggleDay(r.id, i)}>${l}</button>`)}</div>
        <p class="rt-days-f">It shows as Up next on these days, and in This week. Reminders follow them too.</p>
      </section>
      <div class="card list rt-ex">${r.ex.map((e, i) => html`<div class="row" key=${i}>
        <span class="rt-n">${i + 1}</span>
        <span class="row-main"><span class="row-title">${exById(e.x, s)?.n || 'Exercise'}</span></span>
        <span class="row-detail">${e.sets || 3} × ${e.reps || '8–12'}</span>
      </div>`)}</div>
      <button class="btn btn-primary block big" disabled=${!!s.fitness.active} onClick=${() => { close(); onStart(r); }}>${PLAY()} Start ${r.name}</button>
    </div>`;
}

// Copy a starter plan's workouts into your routines
export function addProgramme(id, { quiet } = {}) {
  const p = PROGRAMMES.find((x) => x.id === id);
  if (!p) return;
  S.update((d) => {
    p.r.forEach((r) => d.fitness.routines.push({ id: S.uid(), name: r.name, prog: p.id, ex: r.ex.map(([x, sets, reps]) => ({ x, sets, reps })) }));
  });
  if (!quiet) { haptic(15); toast(`${p.name} added to your routines`); }
}

export function openProgrammes() { openSheet((close) => html`<${Programmes} close=${close} />`, { tall: true }); }
// A plan's icon (Lucide, from the goal icon set) in a soft square of its colour
const PlanIcon = ({ p, big }) => html`<span class="row-ic tinted ${big ? 'fx-plan-ic-big' : ''}" style=${`--c:${p.color}`}>${iconFor({ icon: p.icon })?.s()}</span>`;
const planTags = (p) => [p.level, p.days.replace(' a week', '/wk'), p.eq];

// The list: one short row per plan. Tap for the details.
function Programmes({ close }) {
  const s = useApp();
  const have = new Set(s.fitness.routines.map((r) => r.prog).filter(Boolean));
  return html`
    <${SheetBar} title="Starter plans" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Ready-made plans. Tap one to see its workouts.</p>
      <div class="card list">
        ${PROGRAMMES.map((p) => html`<button class="row tap fx-plan-row" key=${p.id} onClick=${() => openPlan(p.id)}>
          <${PlanIcon} p=${p} />
          <span class="row-main"><span class="row-title">${p.name}</span>
            <span class="fx-plan-tags">${planTags(p).map((t) => html`<span key=${t}>${t}</span>`)}</span></span>
          ${have.has(p.id) && html`<span class="pill sm ok">Added</span>`}
          <span class="row-chev">${Icon.chevron()}</span>
        </button>`)}
      </div>
    </div>`;
}

// One plan: what it is, each workout's exercises with sets × reps, and Add plan
export function openPlan(id) { openSheet((close) => html`<${Plan} id=${id} close=${close} />`, { tall: true }); }
function Plan({ id, close }) {
  const s = useApp();
  const p = PROGRAMMES.find((x) => x.id === id);
  if (!p) return null;
  const added = s.fitness.routines.some((r) => r.prog === p.id);
  return html`
    <${SheetBar} title=${p.name} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <div class="fx-plan-hero">
        <${PlanIcon} p=${p} big />
        <h2>${p.name}</h2>
        <div class="fx-plan-tags center">${planTags(p).map((t) => html`<span key=${t}>${t}</span>`)}<span>${p.r.length} workout${p.r.length === 1 ? '' : 's'}</span></div>
        <p class="muted">${p.d}</p>
      </div>
      ${p.r.map((r) => html`<${Group} key=${r.name} header=${r.name}>
        ${r.ex.map(([x, sets, reps]) => { const e = exById(x); return html`<button class="row tap" key=${x} onClick=${() => openExercise(x)}>
          <${ExIcon} e=${e} /><span class="row-main"><span class="row-title">${e.n}</span></span>
          <span class="row-detail fx-plan-sr">${sets} × ${reps}</span></button>`; })}
      <//>`)}
      ${added ? html`<button class="btn btn-tinted block" onClick=${() => { close(); setTimeout(openRoutines, 350); }}>Added · Open Your Routines</button>`
        : html`<button class="btn btn-primary block big" onClick=${() => { addProgramme(p.id); close(); }}>${Icon.plus()} Add Plan</button>`}
      <p class="tiny muted center">Adding copies these workouts into your routines, where you can change anything.</p>
    </div>`;
}

/* ---------- edit a routine (or make a new one) ---------- */
export function openRoutineEditor(id = null) { openSheet((close) => html`<${RoutineEditor} id=${id} close=${close} />`, { tall: true }); }
// Each exercise is one row ("4 sets × 6–8"); tapping it opens its own small screen for sets, reps, order and removing.
// While editing, each exercise carries a temporary key (k) so that screen keeps pointing at it after it moves.
function RoutineEditor({ id, close }) {
  const s = S.getState();
  const orig = s.fitness.routines.find((r) => r.id === id);
  const [name, setName] = useState(orig?.name || '');
  const [ex, setEx] = useState(() => (orig?.ex || []).map((e) => ({ ...e, k: S.uid() })));
  const ok = name.trim() && ex.length;
  const change = (k, patch) => setEx((list) => list.map((e) => (e.k === k ? { ...e, ...patch } : e)));
  const move = (k, d) => setEx((list) => { const i = list.findIndex((e) => e.k === k); const j = i + d; if (i < 0 || j < 0 || j >= list.length) return list; const n = [...list]; const [x] = n.splice(i, 1); n.splice(j, 0, x); return n; });
  const remove = (k) => setEx((list) => list.filter((e) => e.k !== k));
  const latest = useRef(ex);
  latest.current = ex;
  const posOf = (k) => ({ i: latest.current.findIndex((e) => e.k === k), n: latest.current.length });
  // Build it with Renu: describe the workout, Renu picks the exercises (one Renu message). You can change everything after.
  const [ask, setAsk] = useState('');
  const [building, setBuilding] = useState(false);
  const [note, setNote] = useState('');
  const canAsk = renuOpen() && !s.bot?.blocked && !(S.ageOf(s.profile) != null && S.ageOf(s.profile) < 18) && !!s.bot?.agreedAt;
  const build = async (text = ask) => {
    const t = text.trim();
    if (!t || building) return;
    haptic(12); setBuilding(true); setNote('');
    try {
      const st = S.getState();
      const r = await A.call('POST', '/bot/routine', { describe: t, library: EXERCISES.map((e) => `${e.id}: ${e.n}`).join('\n'), context: st.bot?.useData ? contextFor(st, Date.now(), FitData) : '' });
      setEx(r.exercises.map((e) => ({ x: e.id, sets: e.sets, reps: String(e.reps || '').replace(/(\d)\s*-\s*(\d)/g, '$1–$2'), k: S.uid() })));
      if (!name.trim()) setName(r.name);
      setNote(r.note || '');
      haptic([15, 30, 15]); toast(`Renu picked ${r.exercises.length} exercises. Change anything you like`);
    } catch (e) { toast(e.message || 'Renu couldn’t build that. Try again'); }
    finally { setBuilding(false); }
  };
  const IDEAS = ['Full body, 30 minutes', 'Push day at the gym', 'Legs, no equipment', 'Upper body, dumbbells'];
  const addEx = () => pickExercises((ids) => setEx((list) => [...list, ...ids.map((x) => ({ x, sets: 3, reps: '', k: S.uid() }))]));
  const save = () => {
    if (!ok) return;
    S.update((d) => {
      const r = { id: id || S.uid(), name: name.trim().slice(0, 40), prog: orig?.prog, ...(orig?.days?.length ? { days: orig.days } : {}), ex: ex.map(({ k, ...e }) => e) };
      if (id) d.fitness.routines = d.fitness.routines.map((x) => (x.id === id ? r : x));
      else d.fitness.routines.push(r);
    });
    haptic(15); toast(id ? 'Routine saved' : 'Routine made'); close();
  };
  const del = () => confirmSheet({
    title: 'Delete routine', text: `Delete “${orig.name}”? Workouts you’ve done with it stay in your history.`, confirm: 'Delete Routine',
    onConfirm: () => { close(); S.update((d) => { d.fitness.routines = d.fitness.routines.filter((x) => x.id !== id); }); toast('Routine deleted'); },
  });
  return html`
    <${SheetBar} title=${id ? 'Edit routine' : 'New routine'} left=${html`<button class="link" onClick=${close}>Cancel</button>`} right=${html`<button class="link b" disabled=${!ok} onClick=${save}>Save</button>`} />
    <div class="sheet-body rb-body">
      ${canAsk && !id && html`<div class=${`card ai-card rb ${building ? 'busy' : ''}`}>
        <div class="rb-k">${Icon.sparkle()} Build it with Renu</div>
        <form class="rb-form" onSubmit=${(e) => { e.preventDefault(); build(); }}>
          <input class="rb-in" placeholder="e.g. Upper body, 45 minutes, dumbbells" maxlength="200" value=${ask} disabled=${building} onInput=${(e) => setAsk(e.target.value)} aria-label="Describe the workout" />
          <button class="btn rb-go" type="submit" disabled=${!ask.trim() || building}>${building ? 'Building…' : 'Build'}</button>
        </form>
        ${!ex.length && !building && html`<div class="rb-ideas">${IDEAS.map((x) => html`<button key=${x} type="button" onClick=${() => { setAsk(x); build(x); }}>${x}</button>`)}</div>`}
        ${note && html`<p class="rb-note">${note}</p>`}
      </div>`}
      <div class="card rb-name"><input class="fx-name in-card" placeholder="Routine name, e.g. Push day" maxlength="40" value=${name} onInput=${(e) => setName(e.target.value)} /></div>
      <${Group} header="Exercises" footer=${ex.length ? 'Tap an exercise to change its sets, reps or order.' : ''}>
        ${ex.length ? ex.map((e, i) => {
          const x = exById(e.x, s);
          return html`<button class=${`row tap fx-rt ${building ? '' : 'rb-in-anim'}`} key=${e.k} style=${`--i:${i}`} onClick=${() => openExerciseSettings({ e, x, posOf, change, move, remove })}>
            <span class="fx-rt-n">${i + 1}</span>
            <span class="row-main"><span class="row-title">${x.n}</span><span class="row-sub">${setsText(e)}</span></span>
            <span class="row-chev">${Icon.chevron()}</span>
          </button>`;
        }) : html`<div class="row"><span class="row-main"><span class="row-sub">${canAsk && !id ? 'Ask Renu above, or add your own below.' : 'No exercises yet. Add some below.'}</span></span></div>`}
      <//>
      <button class="btn block big fx-add-ex fx-add-soft" onClick=${addEx}>${Icon.plus()} Add Exercises</button>
      ${id && html`<button class="fx-discard" onClick=${del}>Delete Routine</button>`}
    </div>`;
}

/* ---------- one exercise in a routine: sets, reps, order ---------- */
const setsText = (e) => `${e.sets} ${e.sets === 1 ? 'set' : 'sets'}${e.reps ? ` × ${e.reps}` : ''}`;
// Common targets as chips, so there's nothing to type; Custom for anything else
const REP_CHIPS = { reps: ['5', '6–8', '8–12', '10–15', '15–20'], time: ['20 s', '30 s', '45 s', '60 s'] };
function openExerciseSettings(p) { openSheet((close) => html`<${ExerciseSettings} ...${p} close=${close} />`); }
function ExerciseSettings({ e, x, posOf, change, move, remove, close }) {
  const chips = x.t === 't' ? REP_CHIPS.time : REP_CHIPS.reps;
  const [sets, setSets] = useState(e.sets || 3);
  const [reps, setReps] = useState(e.reps || '');
  const [custom, setCustom] = useState(!!e.reps && !chips.includes(e.reps));
  const [, redraw] = useState(0);
  const { i, n } = posOf(e.k);
  const upd = (patch) => change(e.k, patch);
  const setS = (v) => { haptic(); setSets(v); upd({ sets: v }); };
  const pick = (v) => { haptic(); const next = reps === v ? '' : v; setReps(next); setCustom(false); upd({ reps: next }); };
  const shift = (d) => { haptic(); move(e.k, d); setTimeout(() => redraw((t) => t + 1), 0); };
  return html`
    <${SheetBar} title=${x.n} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <${Group} header="Sets">
        <div class="fx-sets-big">
          <button aria-label="Fewer sets" disabled=${sets <= 1} onClick=${() => setS(sets - 1)}>−</button>
          <b aria-live="polite">${sets}</b>
          <button aria-label="More sets" disabled=${sets >= 10} onClick=${() => setS(sets + 1)}>+</button>
        </div>
      <//>
      <${Group} header=${x.t === 't' ? 'Time per set' : 'Reps per set'} footer="A target to aim for. You can always do more or less on the day.">
        <div class="chip-row pad-chips">
          ${chips.map((v) => html`<button key=${v} class="chip big ${reps === v && !custom ? 'on' : ''}" style="--c:#3B9BFF" onClick=${() => pick(v)}>${v}</button>`)}
          <button class="chip big ${custom ? 'on' : ''}" style="--c:#3B9BFF" onClick=${() => { haptic(); setCustom(true); }}>Custom</button>
        </div>
        ${custom && html`<div class="pad"><input class="fx-reps-in" autofocus placeholder=${x.t === 't' ? 'e.g. 90 s' : 'e.g. 10 each side'} maxlength="12" value=${reps}
          onInput=${(ev) => { setReps(ev.target.value); upd({ reps: ev.target.value }); }} aria-label="Your own target" /></div>`}
      <//>
      <${Group}>
        <button class="row tap" disabled=${i <= 0} onClick=${() => shift(-1)}><span class="row-ic tinted" style="--c:#8E8E93">↑</span><span class="row-main"><span class="row-title">Move up</span></span></button>
        <button class="row tap" disabled=${i < 0 || i >= n - 1} onClick=${() => shift(1)}><span class="row-ic tinted" style="--c:#8E8E93">↓</span><span class="row-main"><span class="row-title">Move down</span></span></button>
        <button class="row tap" onClick=${() => openExercise(e.x)}><span class="row-ic tinted" style="--c:#30D158">${Icon.doc()}</span><span class="row-main"><span class="row-title">How to do it</span></span><span class="row-chev">${Icon.chevron()}</span></button>
      <//>
      <button class="btn btn-plain danger block" onClick=${() => { haptic(12); remove(e.k); close(); }}>Remove from Routine</button>
    </div>`;
}
