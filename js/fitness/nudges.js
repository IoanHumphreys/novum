// Nudges: small things to remember each day and tick off (a protein shake twice a day, creatine, water…).
// Each nudge is one row of the same shape (s.fitness.nudges): { id, name, icon, times: ['HH:MM'], days: [0-6, Monday
// first] ([] = every day), log: { 'YYYY-MM-DD': ticks } }. A nudge with two times wants two ticks a day.
// Notifications go out from the server at each time (push.js sends name, times, days and today's ticks).
// Renu can add and tick them (buttons under its replies), and sees what's left today.
import { useState, useEffect } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import { html, haptic, Icon, openSheet, SheetBar, Group, Toggle, toast, Empty } from '../ui.js';
import { confirmSheet, toggleTick, typeText } from '../shared.js';
import { lineIcon, GoalIcon } from '../goal-icons.js';
import { hasAmount, amountText, QuickAdd, openAmount, addAmount } from '../amounts.js';
import { renuOpen } from '../renu-core.js';

function useApp() { const [s, setS] = useState(S.getState()); useEffect(() => S.subscribe(setS), []); return s; }

export const MAX_NUDGES = 20;
const MAX_TIMES = 6;
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// Ready-made nudges: one tap, then change anything
export const TEMPLATES = [
  { name: 'Protein shake', icon: 'cup-soda', times: ['10:00', '16:00'] },
  { name: 'Creatine', icon: 'pill', times: ['09:00'] },
  { name: 'Drink water', icon: 'droplet', times: ['10:00', '13:00', '16:00', '19:00'] },
  { name: 'Vitamins', icon: 'pill', times: ['08:00'] },
  { name: 'Stretch', icon: 'wind', times: ['20:00'] },
  { name: 'Eat a proper meal', icon: 'utensils', times: ['13:00'] },
];
const ICONS = ['cup-soda', 'pill', 'droplet', 'utensils', 'apple', 'salad', 'coffee', 'zap', 'dumbbell', 'wind', 'bed', 'sun', 'moon', 'heart-pulse', 'sparkles'];

/* ---------- the rules live in plan.js (tested in test/plan.test.mjs) ---------- */
import { toMin, fmtTime, isToday, goalOf, doneOf, dueOf, dueCount, nextTime, daysText, linkedHabit, habitsToday, habitsLeft, habitDone, habitAt } from './plan.js';
export { fmtTime, isToday, goalOf, doneOf, dueOf, dueCount };
const cleanTimes = (ts) => [...new Set((ts || []).filter((t) => /^\d{2}:\d{2}$/.test(t)))].sort().slice(0, MAX_TIMES);

/* ---------- changing them ---------- */
export function tick(id, by = 1) {
  const key = S.dayKey();
  let done = 0, goal = 1, name = '', habit = '', amountTo = null, amountBy = 0;
  S.update((d) => {
    const n = (d.fitness.nudges || []).find((x) => x.id === id);
    if (!n) return;
    goal = goalOf(n); name = n.name;
    n.log = Object.fromEntries(Object.entries(n.log || {}).filter(([k]) => k >= S.dayKey(S.addDays(new Date(), -40))));
    const before = n.log[key] || 0;
    n.log[key] = Math.max(0, Math.min(goal, before + by));
    done = n.log[key];
    // Counts towards a habit: all of today's ticks done ticks the habit; undoing one takes it back off
    const lg = linkedHabit(d.goals, n);
    const g = lg && d.goals.find((x) => x.id === lg.id);
    // A habit with a daily amount (2,000 ml): each tick adds its share (4 water nudges: 500 ml each)
    if (g && hasAmount(g)) { if (done !== before) { amountTo = g.id; amountBy = (done - before) * (Number(g.dailyTarget) / goal); } }
    else if (g && (before >= goal) !== (done >= goal)) {
      const ts = new Set(g.ticks || []);
      if (done >= goal) { if (!ts.has(key)) { ts.add(key); habit = g.name; } } else ts.delete(key);
      g.ticks = [...ts].sort();
    }
  });
  if (amountTo) addAmount(amountTo, amountBy);
  if (by > 0) { haptic(done >= goal ? [15, 30, 15] : 12); if (habit) toast(`${habit} ticked for today`); else if (done >= goal && goal > 1) toast(`${name}: all ${goal} done today`); }
  else haptic(8);
  return { done, goal };
}
// Renu's "tick" button names the nudge: find it by name
export const findNudge = (s, name) => (s.fitness?.nudges || []).find((n) => n.name.trim().toLowerCase() === String(name || '').trim().toLowerCase());
export function addNudge({ name, icon, times, days, habit = '' }) {
  const s = S.getState();
  if ((s.fitness.nudges || []).length >= MAX_NUDGES) { toast(`You can have up to ${MAX_NUDGES} nudges`); return null; }
  const n = { id: S.uid(), name: String(name || '').trim().slice(0, 40) || 'Nudge', icon: icon || iconGuess(name), times: cleanTimes(times), days: (days || []).filter((x) => x >= 0 && x <= 6), ...(habit ? { habit } : {}), log: {} };
  S.update((d) => { d.fitness.nudges = [...(d.fitness.nudges || []), n]; });
  return n;
}
// A sensible icon from the name (for nudges Renu makes)
export function iconGuess(name) {
  const t = String(name || '').toLowerCase();
  return /shake|protein|smoothie/.test(t) ? 'cup-soda' : /creatine|vitamin|supplement|pill|tablet|omega|magnesium|zinc/.test(t) ? 'pill'
    : /water|drink|hydrat/.test(t) ? 'droplet' : /meal|eat|lunch|dinner|breakfast|snack/.test(t) ? 'utensils' : /stretch|mobility|yoga/.test(t) ? 'wind'
      : /sleep|bed/.test(t) ? 'bed' : /walk|steps|run/.test(t) ? 'footprints' : /coffee|caffeine/.test(t) ? 'coffee' : 'sparkles';
}

/* ---------- the button beside the Fitness title ---------- */
export function NudgeButton({ s }) {
  const n = dueCount(s);
  return html`<button class="nudge-btn ai-card" aria-label=${n ? `Nudges, ${n} to tick off` : 'Nudges'} onClick=${() => { haptic(); openNudges(); }}>
    <span class="nudge-btn-ic">${Icon.bell()}</span><span>Nudges</span>${n > 0 && html`<span class="nudge-count">${n > 9 ? '9+' : n}</span>`}
  </button>`;
}

/* ---------- the Nudges screen ---------- */
export function openNudges() { openSheet((close) => html`<${Nudges} close=${close} />`, { tall: true }); }
function Nudges({ close }) {
  const s = useApp();
  const list = s.fitness.nudges || [];
  const today = list.filter((n) => isToday(n));
  const later = list.filter((n) => !isToday(n));
  const habits = (s.goals || []).filter((g) => g.type === 'habit');
  const habitsNow = habitsToday(s);
  const left = today.reduce((a, n) => a + goalOf(n) - doneOf(n), 0) + habitsLeft(s);
  const due = dueCount(s);
  const canAsk = renuOpen() && !s.bot?.blocked && !(S.ageOf(s.profile) != null && S.ageOf(s.profile) < 18) && !!s.bot?.agreedAt;
  const planned = (s.fitness.routines || []).some((r) => r.days?.length);
  return html`
    <${SheetBar} title="Nudges" left=${list.length ? html`<button class="link" onClick=${openTemplates}>Add</button>` : null} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      ${(list.length > 0 || habits.length > 0) && html`<p class="muted center sheet-intro">${due && due < left ? `${due} due now · ${left} left today` : left ? `${left} to tick off today` : today.length || habitsNow.length ? 'All done for today. Nice.' : 'Nothing for today.'}</p>`}
      ${habits.length > 0 && html`<${Group} header="Habits" footer=${`Ticking here ticks them on Home too. Tap one to change its reminder.`}>
        ${habits.map((g) => html`<${HabitRow} key=${g.id} s=${s} g=${g} off=${!habitsNow.includes(g)} />`)}
        <button class="row tap" onClick=${() => openHabitShared()}>
          <span class="row-ic tinted" style="--c:#8E8E93">${Icon.bell()}</span>
          <span class="row-main"><span class="row-title">Habit reminder</span><span class="row-sub">${s.notifyPrefs?.habits === false ? 'Off' : `${fmtTime(s.notifyPrefs?.habitsAt || '18:00')} · habits without their own time`}</span></span>
          <span class="row-chev">${Icon.chevron()}</span></button>
      <//>`}
      ${list.length ? html`
        ${today.length > 0 && html`<${Group} header="Today">${today.map((n) => html`<${NudgeRow} key=${n.id} n=${n} />`)}<//>`}
        ${later.length > 0 && html`<${Group} header="Other days">${later.map((n) => html`<${NudgeRow} key=${n.id} n=${n} off />`)}<//>`}
        <button class="btn btn-tinted block" onClick=${openTemplates}>${Icon.plus()} Add a Nudge</button>`
      : html`<${Empty} icon=${Icon.bell()} color="#5AC8FA" title=${habits.length ? 'No nudges yet' : 'Nothing to remember yet'} text="Add the small things you want to keep on top of, like a protein shake twice a day. You'll get a notification at each time, and tick them off here." />
        <${Templates} onPick=${(t) => openEditor(null, t)} />`}
      ${canAsk && html`<button class="card ai-card nudge-renu tap" onClick=${() => { close(); askRenu(); }}>
        <span class="ai-k">${Icon.sparkle()} Set it up with Renu</span>
        <span class="nudge-renu-s">Say what you need, like “remind me to have a protein shake at 10 and 4”.</span>
      </button>`}
      <${Group} header="Workouts" footer=${planned ? 'On days you’ve planned a workout and haven’t trained yet.' : 'Plan workout days in This week to get these.'}>
        <div class="row">
          <span class="row-ic tinted" style="--c:#30D158">${Icon.dumbbell()}</span>
          <span class="row-main"><span class="row-title">Planned days</span><span class="row-sub">${s.fitness.planAt ? `Reminder at ${fmtTime(s.fitness.planAt)}` : 'No reminder'}</span></span>
          ${s.fitness.planAt && html`<input type="time" class="time-in" value=${s.fitness.planAt} onChange=${(e) => e.target.value && S.update((d) => { d.fitness.planAt = e.target.value; })} />`}
          <${Toggle} on=${!!s.fitness.planAt} label="Planned workout reminder" onChange=${(v) => S.update((d) => { d.fitness.planAt = v ? '08:00' : ''; })} />
        </div>
      <//>
      <p class="tiny muted center">Nudges arrive as notifications when they're switched on in Profile → Notifications.</p>
    </div>`;
}

// One nudge: tap the circle to tick, tap the rest to change it
function NudgeRow({ n, off }) {
  const goal = goalOf(n), done = doneOf(n), full = done >= goal;
  const nt = nextTime(n);
  const sub = off ? `${daysText(n)}${n.times?.length ? ` · ${n.times.map(fmtTime).join(', ')}` : ''}`
    : full ? 'Done for today' : `${goal > 1 ? `${done} of ${goal}` : 'To do'}${nt ? ` · next ${fmtTime(nt)}` : n.times?.length ? '' : ' · any time'}`;
  const linked = linkedHabit(S.getState().goals, n);
  return html`<div class=${`row nudge-row ${full && !off ? 'full' : ''}`}>
    <button class="nudge-main" onClick=${() => openEditor(n.id)}>
      <span class="row-ic tinted" style="--c:#5AC8FA">${lineIcon(n.icon)}</span>
      <span class="row-main"><span class="row-title">${n.name}</span><span class="row-sub">${sub}${linked ? ` · counts towards ${linked.name}` : ''}</span></span>
    </button>
    ${!off && html`<button class=${`nudge-tick ${full ? 'on' : ''}`} aria-label=${full ? `${n.name} done. Tap to undo one` : `Tick off ${n.name}`}
      onClick=${() => tick(n.id, full ? -1 : 1)}>
      ${goal > 1 && !full ? html`<${Dots} n=${goal} d=${done} />` : Icon.check()}
    </button>`}
  </div>`;
}
// A habit from Goals & Habits: the same tick as Home, its reminder set here
function HabitRow({ s, g, off }) {
  const done = habitDone(g), at = habitAt(s, g);
  const when = at ? `${g.remindAt ? 'Reminder' : 'With habit reminder'} · ${fmtTime(at)}` : 'No reminder';
  const sub = off ? `${S.habitDaysText(g) || typeText(g)} · ${when}` : hasAmount(g) ? `${done ? 'Done · ' : ''}${amountText(g)}` : done ? 'Done for today' : `${typeText(g)} · ${when}`;
  return html`<div class=${`row nudge-row ${done && !off ? 'full' : ''}`}>
    <button class="nudge-main" onClick=${() => openHabitReminder(g.id)}>
      <span class="row-ic tinted" style=${`--c:${g.color || '#3B9BFF'}`}><${GoalIcon} g=${g} /></span>
      <span class="row-main"><span class="row-title">${g.name}</span><span class="row-sub">${sub}</span></span>
    </button>
    ${!off && (hasAmount(g) && !done ? html`<${QuickAdd} g=${g} cls="in-nudges" />` : html`<button class=${`nudge-tick ${done ? 'on' : ''}`} aria-pressed=${done} aria-label=${done ? `${g.name} done. Tap to undo` : `Tick off ${g.name}`}
      onClick=${() => (hasAmount(g) ? openAmount(g.id) : toggleTick(g.id))}>${Icon.check()}</button>`)}
  </div>`;
}
// One habit's reminder: its own time, or the shared habit reminder
function openHabitReminder(id) { openSheet((close) => html`<${HabitReminder} id=${id} close=${close} />`); }
function HabitReminder({ id, close }) {
  const s = useApp();
  const g = (s.goals || []).find((x) => x.id === id);
  if (!g) return null;
  const set = (v) => S.update((d) => { const x = d.goals.find((y) => y.id === id); if (x) x.remindAt = v; });
  const shared = s.notifyPrefs?.habits === false ? '' : (s.notifyPrefs?.habitsAt || '18:00');
  const edit = () => { close(); import('../tabs/goals.js').then((m) => setTimeout(() => m.openGoalEditor(g), 350)); };
  return html`<${SheetBar} title=${g.name} left=${html`<button class="link" onClick=${edit}>Edit</button>`} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <${Group} header="Reminder" footer=${g.remindAt ? 'A notification at this time on the habit’s days, unless it’s ticked.' : shared ? `Comes with your habit reminder at ${fmtTime(shared)}, unless it’s ticked.` : 'No reminder. Switch on its own time, or the habit reminder.'}>
        <div class="row">
          <span class="row-main"><span class="row-title">Its own time</span></span>
          ${g.remindAt && html`<input type="time" class="time-in" value=${g.remindAt} onChange=${(e) => e.target.value && set(e.target.value)} aria-label="Reminder time" />`}
          <${Toggle} on=${!!g.remindAt} label="Its own time" onChange=${(v) => { haptic(6); set(v ? (shared || '18:00') : ''); }} />
        </div>
      <//>
      <p class="tiny muted center">${S.habitDaysText(g) ? `Set for ${S.habitDaysText(g)}. ` : ''}Change its days and target with Edit.</p>
    </div>`;
}
// The shared habit reminder (was in Profile → Notifications)
function openHabitShared() { openSheet((close) => html`<${HabitShared} close=${close} />`); }
function HabitShared({ close }) {
  const s = useApp();
  const n = s.notifyPrefs || {};
  const setN = (patch) => S.update((d) => { d.notifyPrefs = { ...d.notifyPrefs, ...patch }; });
  return html`<${SheetBar} title="Habit reminder" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <${Group} footer="One notification listing the habits not ticked yet today. Habits with their own time get their own.">
        <div class="row">
          <span class="row-main"><span class="row-title">Habit reminder</span></span>
          ${n.habits !== false && html`<input type="time" class="time-in" value=${n.habitsAt || '18:00'} onChange=${(e) => e.target.value && setN({ habitsAt: e.target.value })} aria-label="Habit reminder time" />`}
          <${Toggle} on=${n.habits !== false} label="Habit reminder" onChange=${(v) => { haptic(6); setN({ habits: v }); }} />
        </div>
      <//>
    </div>`;
}

// Two or more a day: a ring split into parts, the done parts filled
function Dots({ n, d }) {
  const r = 15, c = 2 * Math.PI * r, gap = 3, seg = c / n - gap;
  return html`<svg class="nudge-ring" viewBox="0 0 36 36" aria-hidden="true">${Array.from({ length: n }, (_, i) => html`<circle key=${i} cx="18" cy="18" r=${r}
    class=${i < d ? 'on' : ''} stroke-dasharray=${`${seg} ${c - seg}`} stroke-dashoffset=${-(i * (c / n)) + c / 4} />`)}<text x="18" y="22.5">${d}/${n}</text></svg>`;
}

/* ---------- add: templates ---------- */
function Templates({ onPick }) {
  return html`<${Group} header="Ideas">
    ${TEMPLATES.map((t) => html`<button class="row tap" key=${t.name} onClick=${() => onPick(t)}>
      <span class="row-ic tinted" style="--c:#5AC8FA">${lineIcon(t.icon)}</span>
      <span class="row-main"><span class="row-title">${t.name}</span><span class="row-sub">${t.times.length === 1 ? `Once a day · ${fmtTime(t.times[0])}` : `${t.times.length} times a day`}</span></span>
      <span class="row-chev">${Icon.chevron()}</span></button>`)}
    <button class="row tap" onClick=${() => onPick(null)}>
      <span class="row-ic tinted" style="--c:#8E8E93">${Icon.plus()}</span>
      <span class="row-main"><span class="row-title">Your own</span><span class="row-sub">Anything you want reminding about</span></span>
      <span class="row-chev">${Icon.chevron()}</span></button>
  <//>`;
}
function openTemplates() {
  openSheet((close) => html`<${SheetBar} title="Add a nudge" left=${html`<button class="link" onClick=${close}>Cancel</button>`} />
    <div class="sheet-body"><${Templates} onPick=${(t) => { close(); setTimeout(() => openEditor(null, t), 350); }} /></div>`, { tall: true });
}
// Renu's chat opens with the start of a message ready to finish
function askRenu() {
  try { sessionStorage.setItem('renuDraft', 'Remind me to '); } catch { /* blocked */ }
  location.hash = '#bot';
}

/* ---------- add or change one ---------- */
export function openEditor(id, tpl = null) { openSheet((close) => html`<${Editor} id=${id} tpl=${tpl} close=${close} />`, { tall: true }); }
function Editor({ id, tpl, close }) {
  const orig = (S.getState().fitness.nudges || []).find((n) => n.id === id);
  const start = orig || tpl || { name: '', icon: 'sparkles', times: ['09:00'], days: [] };
  const [name, setName] = useState(start.name);
  const [icon, setIcon] = useState(start.icon || 'sparkles');
  const [times, setTimes] = useState(start.times || []);
  const [days, setDays] = useState(start.days?.length ? start.days : [0, 1, 2, 3, 4, 5, 6]);
  const habitList = (S.getState().goals || []).filter((g) => g.type === 'habit');
  // Linked by name unless a habit (or No habit) was picked; saved as the id, or 'none'
  const [habit, setHabit] = useState(() => linkedHabit(habitList, { name: start.name || '', habit: start.habit })?.id || '');
  const [picked, setPicked] = useState(!!start.habit);
  const ok = name.trim() && days.length;
  const save = () => {
    if (!ok) return;
    const every = days.length === 7 ? [] : [...days].sort();
    if (orig) S.update((d) => { const n = d.fitness.nudges.find((x) => x.id === id); if (n) Object.assign(n, { name: name.trim().slice(0, 40), icon, times: cleanTimes(times), days: every, habit: picked ? (habit || 'none') : '' }); });
    else if (!addNudge({ name, icon, times, days: every, habit: picked ? (habit || 'none') : '' })) return;
    haptic(15); toast(orig ? 'Nudge saved' : 'Nudge added'); close();
  };
  const del = () => confirmSheet({ title: 'Delete nudge', text: `Delete “${orig.name}”? You won't be reminded any more.`, confirm: 'Delete Nudge',
    onConfirm: () => { close(); S.update((d) => { d.fitness.nudges = d.fitness.nudges.filter((x) => x.id !== id); }); toast('Nudge deleted'); } });
  const setTime = (i, v) => setTimes((ts) => ts.map((t, j) => (j === i ? v : t)));
  const addTime = () => { haptic(); setTimes((ts) => { const last = ts.length ? toMin(ts.slice().sort().pop()) : 9 * 60 - 180; const m = Math.min(22 * 60, last + 180); return [...ts, `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`]; }); };
  const toggleDay = (i) => { haptic(6); setDays((ds) => (ds.includes(i) ? ds.filter((x) => x !== i) : [...ds, i])); };
  return html`
    <${SheetBar} title=${orig ? 'Edit nudge' : 'New nudge'} left=${html`<button class="link" onClick=${close}>Cancel</button>`} right=${html`<button class="link b" disabled=${!ok} onClick=${save}>Save</button>`} />
    <div class="sheet-body">
      <div class="card rb-name"><input class="fx-name in-card" placeholder="e.g. Protein shake" maxlength="40" value=${name} onInput=${(e) => setName(e.target.value)} aria-label="Name" /></div>
      <${Group} header="Icon">
        <div class="nudge-icons">${ICONS.map((k) => html`<button key=${k} class=${`nudge-icon ${k === icon ? 'on' : ''}`} aria-label=${k} aria-pressed=${k === icon} onClick=${() => { haptic(6); setIcon(k); }}>${lineIcon(k)}</button>`)}</div>
      <//>
      <${Group} header=${times.length > 1 ? `${times.length} times a day` : 'When'} footer=${times.length ? 'A notification at each time. Each one is a tick.' : 'No set time: one tick a day, whenever suits you.'}>
        ${times.map((t, i) => html`<div class="row" key=${i}>
          <span class="row-main"><span class="row-title">${times.length > 1 ? `Time ${i + 1}` : 'Time'}</span></span>
          <input type="time" class="time-in" value=${t} onChange=${(e) => e.target.value && setTime(i, e.target.value)} aria-label=${`Time ${i + 1}`} />
          <button class="icon-btn muted" aria-label="Remove this time" onClick=${() => { haptic(6); setTimes((ts) => ts.filter((_, j) => j !== i)); }}>${Icon.trash()}</button>
        </div>`)}
        ${times.length < MAX_TIMES && html`<button class="row tap" onClick=${addTime}><span class="row-main"><span class="row-title nudge-add-t">${Icon.plus()} Add a Time</span></span></button>`}
      <//>
      <${Group} header="Days" footer=${days.length ? daysText({ days: days.length === 7 ? [] : days }) : 'Pick at least one day.'}>
        <div class="nudge-days">${DAYS.map((l, i) => html`<button key=${l} class=${`nudge-day ${days.includes(i) ? 'on' : ''}`} aria-pressed=${days.includes(i)} onClick=${() => toggleDay(i)}>${l[0]}</button>`)}</div>
      <//>
      ${habitList.length > 0 && html`<${Group} header="Counts towards" footer=${habit ? `When all of a day's ticks are done, ${habitList.find((g) => g.id === habit)?.name} is ticked for that day too.` : 'Pick a habit and finishing this nudge ticks it too.'}>
        <button class=${`row tap nudge-link ${!habit ? 'on' : ''}`} aria-pressed=${!habit} onClick=${() => { haptic(6); setHabit(''); setPicked(true); }}>
          <span class="row-main"><span class="row-title">No habit</span></span>${!habit && html`<span class="nudge-link-ok">${Icon.check()}</span>`}</button>
        ${habitList.map((g) => html`<button key=${g.id} class=${`row tap nudge-link ${habit === g.id ? 'on' : ''}`} aria-pressed=${habit === g.id} onClick=${() => { haptic(6); setHabit(g.id); setPicked(true); }}>
          <span class="row-ic tinted" style=${`--c:${g.color || '#3B9BFF'}`}><${GoalIcon} g=${g} /></span>
          <span class="row-main"><span class="row-title">${g.name}</span></span>${habit === g.id && html`<span class="nudge-link-ok">${Icon.check()}</span>`}</button>`)}
      <//>`}
      ${orig && html`<button class="fx-discard" onClick=${del}>Delete Nudge</button>`}
    </div>`;
}
