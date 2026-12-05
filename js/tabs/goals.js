// Goals tab: goal list, goal detail, goal editor and New Year ideas.
import { useState } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import { html, haptic, Icon, Ring, openSheet, SheetBar, Page, Segmented, Toggle, Group, Field, Empty, toast } from '../ui.js';
import { quitPresets, CATEGORIES, catById, COLORS, PRESETS } from '../content.js';
import { GOAL_ICONS, GoalIcon, iconFor, lineIcon } from '../goal-icons.js';
import { DAY, NEW_YEAR, deadlineText, typeText, toggleTick, confirmSheet } from '../shared.js';
import { hasAmount, AmountPanel, QuickAdd, amountText, openAmount } from '../amounts.js';
import { Profile, openWeightSheet } from './me.js';

/* ============ GOALS ============ */
export function Goals({ s }) {
  const addBtn = html`<button class="icon-btn accent" onClick=${() => openGoalEditor()} aria-label="New goal">${Icon.plus()}</button>`;
  return html`<${Page} title="Goals" right=${addBtn}><${GoalsBody} s=${s} /><//>`;
}

// Everything on the goals screen below the title. The Fitness tab shows it under "Goals & habits".
export function GoalsBody({ s }) {
  const [filter, setFilter] = useState('active');
  const all = s.goals.map((g) => ({ g, p: S.goalProgress(g, s) }));
  const list = all.filter(({ p }) => (filter === 'done' ? p.pct >= 1 : filter === 'active' ? p.pct < 1 : true));
  return html`
    <button class="card ny-mini tap" onClick=${openNewYear}>
      <span class="ny-mini-y">2027</span>
      <span class="row-main"><span class="row-title">New Year ideas</span><span class="row-sub">Ready-made goals, added in a tap</span></span>
      <span class="row-chev">${Icon.chevron()}</span>
    </button>

    ${s.goals.length === 0 ? html`<${Empty} icon=${Icon.goals()} color="#3B9BFF" title="No goals yet"
        text="Set goals for 2027 or any date. Habits you tick daily, targets you work towards, and one-off milestones."
        action=${html`<div class="empty-actions"><button class="btn btn-primary" onClick=${openNewYear}>Browse Ideas</button>
          <button class="btn btn-tinted" onClick=${() => openGoalEditor()}>Create Your Own</button></div>`} />`
    : html`
      <div class="pad-x mb12"><${Segmented} options=${[{ value: 'active', label: 'Active' }, { value: 'done', label: 'Complete' }, { value: 'all', label: 'All' }]} value=${filter} onChange=${setFilter} /></div>
      ${list.length === 0 && html`<p class="muted center pad">${filter === 'done' ? 'Nothing complete yet. You’ll get there.' : 'Everything’s complete. Time for a new goal?'}</p>`}
      ${CATEGORIES.map((c) => {
        const items = list.filter(({ g }) => g.category === c.id);
        if (!items.length) return null;
        return html`<${Group} key=${c.id} header=${c.label}>
          ${items.map(({ g, p }) => html`<${GoalRow} key=${g.id} g=${g} p=${p} />`)}
        <//>`;
      })}`}`;
}

export function GoalRow({ g, p }) {
  const today = (g.ticks || []).includes(S.dayKey());
  return html`<div class="row tap goal-row" role="button" tabindex="0" onClick=${() => openGoalDetail(g.id)}>
    <${Ring} pct=${p.pct} size=${46} stroke=${5} color=${g.color}><span class="ring-emoji ring-gi" style=${`color:${g.color}`}><${GoalIcon} g=${g} /></span><//>
    <span class="row-main">
      <span class="row-title">${g.name}</span>
      <span class="row-sub">${hasAmount(g) ? `${amountText(g)} today` : S.goalStartsLater(g) ? `Counts from ${S.fmtDate(S.goalWindow(g).start, { day: 'numeric', month: 'short' })}` : p.label} · ${deadlineText(g)}</span>
    </span>
    ${hasAmount(g) && !today ? html`<${QuickAdd} g=${g} />` : g.type === 'habit'
      ? html`<button class="tick ${today ? 'on' : ''}" style="--c:${g.color}" aria-pressed=${today} aria-label="Done today"
          onClick=${(e) => { e.stopPropagation(); toggleTick(g.id); }}>${Icon.check()}</button>`
      : html`<span class="row-detail">${Math.round(p.pct * 100)}%</span><span class="row-chev">${Icon.chevron()}</span>`}
  </div>`;
}

export function openGoalDetail(id) { openSheet((close) => html`<${GoalDetail} id=${id} close=${close} />`, { tall: true }); }

export function GoalDetail({ id, close }) {
  const s = S.getState();
  const g = s.goals.find((x) => x.id === id);
  const [val, setVal] = useState('');
  if (!g) return html`<${SheetBar} title="Goal" right=${html`<button class="link b" onClick=${close}>Done</button>`} />`;
  const p = S.goalProgress(g, s);
  const cat = catById(g.category);
  const todayKey = S.dayKey();
  const del = () => confirmSheet({
    title: 'Delete goal', text: `Delete “${g.name}”? Its history will be removed too.`, confirm: 'Delete Goal',
    onConfirm: () => { close(); S.update((d) => { d.goals = d.goals.filter((x) => x.id !== id); }); toast('Goal deleted'); },
  });
  const addEntry = () => {
    const v = parseFloat(val);
    if (Number.isNaN(v)) return;
    haptic(12);
    S.update((d) => { const x = d.goals.find((y) => y.id === id); x.entries = [...(x.entries || []), { id: S.uid(), date: todayKey, value: v }]; });
    setVal('');
  };

  let body = null;
  if (g.type === 'habit') {
    const done = (g.ticks || []).includes(todayKey);
    const st = S.habitStreak(g);
    const wk = S.weekTicks(g);
    const wkDone = wk.filter((x) => x.done).length;
    const ws = S.weekStart(new Date());
    const ticks = new Set(g.ticks || []);
    // A calendar, one row per week (Mon to Sun), from the week it started (or its first tick) down to this week; 12 weeks at most
    const first = [g.start, ...(g.ticks || [])].filter(Boolean).sort()[0] || todayKey;
    const nWeeks = Math.max(1, Math.min(12, Math.round(S.daysBetween(S.weekStart(S.parseDay(first)), ws) / 7) + 1));
    const weeks = Array.from({ length: nWeeks }, (_, i) => S.addDays(ws, -7 * (nWeeks - 1 - i)));
    body = html`
      ${hasAmount(g) && html`<${AmountPanel} id=${id} />`}
      <button class=${`btn block big dh-main ${done ? 'on' : ''}`} onClick=${() => toggleTick(id)}>
        ${done ? html`${Icon.check()} Done Today` : 'Mark Done Today'}</button>
      <div class="stats3">
        <div><b>${st.value}</b><span>${st.unit} streak</span></div>
        ${g.perWeek >= 7 ? html`<div><b>${S.bestDailyStreak(g)}</b><span>best streak</span></div>` : html`<div><b>${wkDone}/${g.perWeek}</b><span>this week</span></div>`}
        <div><b>${(g.ticks || []).length}</b><span>total</span></div>
      </div>
      <div class="card pad">
        <div class="mini-h">This week</div>
        <div class="weekdots">${wk.map((x, i) => html`<button class="wd ${x.done ? 'on' : ''} ${x.key === todayKey ? 'today' : ''}" style="--c:${g.color}"
          disabled=${x.key > todayKey} onClick=${() => toggleTick(id, x.key)}><span>${'MTWTFSS'[i]}</span><i>${x.done ? Icon.check() : ''}</i></button>`)}</div>
        <div class="mini-h mt16">${nWeeks < 12 ? 'Since you started' : 'Last 12 weeks'}</div>
        <div class="heat" style="--c:${g.color}">
          ${'MTWTFSS'.split('').map((l, i) => html`<b key=${'h' + i}>${l}</b>`)}
          ${weeks.flatMap((w) => Array.from({ length: 7 }, (_, d) => {
            const k = S.dayKey(S.addDays(w, d));
            return html`<i key=${k} class="${ticks.has(k) ? 'on' : ''} ${k > todayKey ? 'future' : ''}" title=${S.fmtDate(k)}></i>`;
          }))}
        </div>
      </div>`;
  } else if (g.type === 'numeric' && g.auto === 'money') {
    body = html`<p class="dh-info">This goal fills itself from your quit counters. Every hour you stay quit adds to it, counting from ${S.fmtDate(S.goalWindow(g).start)}.</p>`;
  } else if (g.type === 'numeric' && g.auto === 'weight') {
    body = html`<p class="dh-info">Uses the latest weight from your Profile.</p>
      <button class="btn block big dh-main" onClick=${openWeightSheet}>Log Weight</button>`;
  } else if (g.type === 'numeric') {
    const entries = [...(g.entries || [])].reverse();
    body = html`
      <div class="card entry-add">
        <input type="number" inputmode="decimal" step="any" placeholder=${g.mode === 'level' ? `New value${g.unit ? ' (' + g.unit + ')' : ''}` : g.unit === '£' ? 'Amount you saved (£)' : `Add amount${g.unit ? ' (' + g.unit + ')' : ''}`}
          value=${val} onInput=${(e) => setVal(e.target.value)} onKeyDown=${(e) => e.key === 'Enter' && addEntry()} />
        <button class="btn sm dh-add" disabled=${val === ''} onClick=${addEntry}>${g.mode === 'level' ? 'Log' : 'Add'}</button>
      </div>
      ${entries.length > 0 && html`<${Group} header="History">
        ${entries.slice(0, 30).map((e) => html`<div class="row" key=${e.id}>
          <span class="row-main"><span class="row-title">${g.mode === 'level' ? '' : '+'}${e.value}${g.unit ? ' ' + g.unit : ''}</span><span class="row-sub">${S.fmtDate(e.date)}</span></span>
          <button class="icon-btn muted" aria-label="Delete entry" onClick=${() => S.update((d) => { const x = d.goals.find((y) => y.id === id); x.entries = x.entries.filter((y) => y.id !== e.id); })}>${Icon.trash()}</button>
        </div>`)}
      <//>`}`;
  } else if (g.type === 'quit') {
    const q = s.quits.find((x) => x.id === g.quitId) || s.quits[0];
    body = html`<p class="dh-info">Linked to your ${q.label.toLowerCase()} counter. Every day you stay ${q.label} free ${g.period === '2027' ? `from ${S.fmtDate(S.quitWindowStart(g, q))} to the end of 2027 ` : ''}fills this ring, including the days before you added this goal.</p>`;
  } else {
    body = html`<button class=${`btn block big dh-main ${g.done ? 'on' : ''}`}
      onClick=${() => { haptic(15); S.update((d) => { const x = d.goals.find((y) => y.id === id); x.done = !x.done; x.doneDate = x.done ? todayKey : null; }); if (!g.done) toast('Milestone complete'); }}>
      ${g.done ? html`${Icon.check()} Completed` : 'Mark as Complete'}</button>`;
  }

  return html`
    <${SheetBar} left=${html`<button class="link" onClick=${() => openGoalEditor(g)}>Edit</button>`}
      right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <div class="detail-hero">
        <${Ring} pct=${p.pct} size=${150} stroke=${8} color=${g.color}>
          <div class="dh-in"><span class="dh-e dh-gi" style=${`color:${g.color}`}><${GoalIcon} g=${g} /></span><b>${Math.round(p.pct * 100)}%</b></div>
        <//>
        <h2 class="dh-name">${g.name}</h2>
        <div class="dh-label">${p.label} <span class="muted">${p.sub}</span></div>
        ${S.goalStartsLater(g) && html`<div class="dh-note">Counts from ${S.fmtDate(S.goalWindow(g).start)}. Ticks before then still build your streak.</div>`}
        <div class="dh-meta">${cat.label} · ${typeText(g)} · ${deadlineText(g)}</div>
      </div>
      ${body}
      <button class="fx-discard" onClick=${del}>Delete Goal</button>
    </div>`;
}

export function openGoalEditor(goal) { openSheet((close) => html`<${GoalEditor} goal=${goal} close=${close} />`, { tall: true }); }

// The kinds of goal, picked first when making one from scratch
const KINDS = [
  { v: 'habit', t: 'Habit', d: 'Something you do on certain days, like the gym, water or reading', ic: 'sprout' },
  { v: 'numeric', t: 'Target', d: 'A number to reach, like saving £500, running 100 km or a weight', ic: 'target' },
  { v: 'milestone', t: 'Milestone', d: 'A one-off you tick once, like booking a trip or passing a test', ic: 'mountain' },
  { v: 'quit', t: 'Stay quit', d: 'Fills by itself every day you stay quit', ic: 'heart-pulse' },
];
// Icon, category and colour from the name, until you pick your own
const LOOKS = [
  [/gym|workout|lift|weights|train/, 'dumbbell', 'fitness', '#30D158'], [/run|jog|5k|10k|marathon/, 'footprints', 'fitness', '#30D158'],
  [/cycl|bike/, 'bike', 'fitness', '#30D158'], [/swim/, 'waves', 'fitness', '#5AC8FA'], [/walk|steps|hike/, 'mountain', 'fitness', '#30D158'],
  [/water|hydrat/, 'droplet', 'health', '#5AC8FA'], [/sleep|bed/, 'bed', 'health', '#BF5AF2'], [/wake|early|morning/, 'alarm-clock', 'habits', '#FF9F0A'],
  [/weigh|\bkg\b|lose|stone/, 'weight', 'health', '#FF375F'], [/eat|veg|fruit|diet|cook|meal|protein/, 'salad', 'health', '#30D158'],
  [/meditat|breath|mindful|calm/, 'brain', 'habits', '#5AC8FA'], [/sav|£|money|debt|budget|spend/, 'piggy-bank', 'money', '#FFD60A'],
  [/read|book/, 'book', 'study', '#BF5AF2'], [/study|exam|revis|learn|course|degree/, 'book-open', 'study', '#BF5AF2'],
  [/language|spanish|french|welsh|german/, 'languages', 'study', '#BF5AF2'], [/writ|journal/, 'pen-line', 'habits', '#3B9BFF'],
  [/guitar|piano|music|sing/, 'music', 'habits', '#FF9F0A'], [/code|coding|program/, 'code', 'study', '#3B9BFF'],
];
const guessLook = (name) => {
  const hit = LOOKS.find(([re]) => re.test(String(name || '').toLowerCase()));
  if (!hit) return null;
  const [, icon, category, color] = hit;
  return { icon, emoji: GOAL_ICONS.find((x) => x.k === icon)?.e || '🎯', category, color };
};
const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
// onToggle(i) works from the latest state, so quick taps all count
function DayPicker({ days, onToggle, label }) {
  return html`<div class="nudge-days">${'MTWTFSS'.split('').map((l, i) => html`<button key=${i} type="button" class=${`nudge-day ${days.includes(i) ? 'on' : ''}`} aria-pressed=${days.includes(i)}
    aria-label=${`${label} ${DAY_NAMES[i]}`} onClick=${() => { haptic(); onToggle(i); }}>${l}</button>`)}</div>`;
}

export function GoalEditor({ goal = {}, close }) {
  const isEdit = !!goal.id;
  const s = S.getState();
  const [f, setF] = useState(() => ({
    name: '', icon: 'target', emoji: '🎯', color: '#3B9BFF', category: 'habits', type: 'habit', perWeek: 7, remindAt: '', period: '2027', end: '2027-12-31',
    mode: 'sum', auto: '', unit: '', target: '', startValue: '', dailyTarget: '', dailyUnit: '', quitId: s.quits[0]?.id || '', ...goal,
  }));
  const set = (patch) => setF((x) => ({ ...x, ...patch }));
  // Making one from scratch: pick the kind first. Editing, or from an idea: straight to the form.
  const [step, setStep] = useState(isEdit || goal.type ? 'form' : 'kind');
  // Look (icon, colour, category) follows the name until you change it yourself
  const [lookMine, setLookMine] = useState(isEdit || !!goal.preset);
  const [lookOpen, setLookOpen] = useState(false);
  const setName = (name) => {
    const patch = { name };
    const look = !lookMine && guessLook(name);
    if (look) Object.assign(patch, look);
    // Typing a gym name makes it a gym goal (days from your workout plan)
    if (!isEdit && f.type === 'habit' && !f.gym && S.looksGym(name)) { const p = S.planDays(s); Object.assign(patch, { gym: true, days: p.length < 7 ? p : [], perWeek: p.length || 3 }); }
    else if (!isEdit && !goal.gym && f.gym && !S.looksGym(name)) Object.assign(patch, { gym: false, days: [], perWeek: 7 });
    set(patch);
  };
  const pickLook = (patch) => { haptic(); setLookMine(true); set(patch); };

  const gym = f.type === 'habit' && !!f.gym;
  const days = f.days || [];
  const hasRoutines = (s.fitness?.routines || []).length > 0;
  // How often (habits other than gym): every day, set days, or a number of times a week on any days
  const [often, setOften] = useState(() => (days.length ? 'days' : (f.perWeek || 7) >= 7 ? 'daily' : 'times'));
  const setOftenMode = (v) => { haptic(); setOften(v); set(v === 'daily' ? { perWeek: 7, days: [] } : v === 'times' ? { perWeek: Math.min(6, f.perWeek >= 7 ? 3 : f.perWeek), days: [] } : { days: days.length ? days : [0, 2, 4], perWeek: days.length || 3 }); };
  const flip = (cur, i) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i].sort());
  const toggleHabitDay = (i) => setF((x) => { const d = flip(x.days || [], i); return { ...x, ...(d.length >= 7 ? { days: [], perWeek: 7 } : { days: d, perWeek: d.length || x.perWeek }) }; });
  // Gym: every day is stored as no days and 7 a week; a name that's just "Gym" or "Gym N× a week" follows the count
  const toggleGymDay = (i) => setF((x) => {
    const cur = x.days?.length || (x.perWeek ?? 7) < 7 ? x.days || [] : [0, 1, 2, 3, 4, 5, 6];
    const d = flip(cur, i);
    const auto = !x.name.trim() || /^gym( (\d× a week|every day))?$/i.test(x.name.trim());
    return { ...x, days: d, perWeek: d.length, ...(auto && d.length ? { name: S.gymName(d.length) } : {}) };
  });

  const track = f.auto === 'weight' ? 'weight' : f.mode === 'level' ? 'level' : f.unit === '£' ? 'money' : 'sum';
  const setTrack = (t) => set(t === 'money' ? { auto: '', unit: '£', mode: 'sum' }
    : t === 'weight' ? { auto: 'weight', unit: 'kg', mode: 'level', startValue: f.startValue === '' ? +(S.latestWeight(s.profile) || 0).toFixed(1) : f.startValue }
      : { auto: '', mode: t, unit: f.auto || f.unit === '£' ? '' : f.unit });
  const numOk = f.type !== 'numeric' || (f.target !== '' && !Number.isNaN(parseFloat(f.target)));
  const [amtOn, setAmtOn] = useState(Number(goal.dailyTarget) > 0);
  const amtOk = f.type !== 'habit' || !amtOn || parseFloat(f.dailyTarget) > 0;
  // A gym goal needs at least one training day (every day is stored as no days and 7 a week)
  const gymOk = !gym || days.length > 0 || f.perWeek >= 7;
  const daysOk = f.type !== 'habit' || gym || often !== 'days' || days.length > 0;
  const valid = f.name.trim() && numOk && amtOk && gymOk && daysOk && (f.period === '2027' || f.end);

  const save = () => {
    if (!valid) return;
    haptic(15);
    const clean = { ...f, name: f.name.trim(), target: f.target === '' ? '' : parseFloat(f.target), startValue: f.startValue === '' ? '' : parseFloat(f.startValue),
      dailyTarget: f.type === 'habit' && amtOn ? parseFloat(f.dailyTarget) : '', dailyUnit: f.type === 'habit' && amtOn ? String(f.dailyUnit || '').trim().slice(0, 12) : '' };
    if (f.type !== 'habit') delete clean.gym;
    S.update((d) => {
      if (isEdit) { const i = d.goals.findIndex((x) => x.id === goal.id); if (i >= 0) d.goals[i] = { ...d.goals[i], ...clean }; }
      else d.goals.push({ ticks: [], entries: [], ...clean, id: S.uid(), start: S.dayKey(), createdAt: new Date().toISOString() });
      // A gym goal's days are the workout plan's days
      if (gym) S.setPlanDays(d, days.length ? days : [0, 1, 2, 3, 4, 5, 6]);
    });
    close();
    toast(isEdit ? 'Goal updated' : 'Goal added');
  };

  if (step === 'kind') {
    return html`
      <${SheetBar} title="New goal" left=${html`<button class="link" onClick=${close}>Cancel</button>`} />
      <div class="sheet-body">
        <p class="muted center sheet-intro">What kind of goal is it?</p>
        <${Group}>
          ${KINDS.filter((k) => k.v !== 'quit' || s.quits.length).map((k) => html`<button key=${k.v} class="row tap goal-kind" onClick=${() => { haptic(); set({ type: k.v }); setStep('form'); }}>
            <span class="row-ic tinted" style="--c:#3B9BFF">${lineIcon(k.ic)}</span>
            <span class="row-main"><span class="row-title">${k.t}</span><span class="row-sub">${k.d}</span></span>
            <span class="row-chev">${Icon.chevron()}</span>
          </button>`)}
        <//>
        <button class="link sm goal-kind-ideas" onClick=${() => { close(); setTimeout(openNewYear, 350); }}>Or Pick a Ready-Made Goal</button>
      </div>`;
  }

  const kind = KINDS.find((k) => k.v === f.type) || KINDS[0];
  const fromScratch = !isEdit && !goal.type;
  const placeholder = { habit: 'Like Gym, or Read 10 pages', numeric: 'Like Save for a holiday', milestone: 'Like Book a trip to Rome', quit: 'Like Stay smoke free' }[f.type];
  return html`
    <${SheetBar} title=${isEdit ? 'Edit goal' : gym ? 'New gym goal' : `New ${kind.t.toLowerCase()}`}
      left=${fromScratch ? html`<button class="link" onClick=${() => setStep('kind')}>Back</button>` : html`<button class="link" onClick=${close}>Cancel</button>`}
      right=${html`<button class="link b" disabled=${!valid} onClick=${save}>${isEdit ? 'Save' : 'Add'}</button>`} />
    <div class="sheet-body">
      <div class="editor-hero">
        <div class="eh-icon" style="background:${f.color}"><${GoalIcon} g=${f} /></div>
        <input class="eh-name" placeholder=${placeholder} value=${f.name} onInput=${(e) => setName(e.target.value)} maxlength="60" aria-label="Goal name" />
      </div>
      ${isEdit && html`<div class="pad"><${Segmented} small options=${[{ value: 'habit', label: 'Habit' }, { value: 'numeric', label: 'Target' }, { value: 'milestone', label: 'Milestone' }, ...(s.quits.length ? [{ value: 'quit', label: 'Stay quit' }] : [])]}
        value=${f.type} onChange=${(v) => set({ type: v })} /></div>`}

      ${gym && html`<${Group} header="Training days" footer=${!days.length && f.perWeek < 7 ? 'Pick at least one day.' : hasRoutines ? 'These are your workout days in Fitness → This week. Change them here or there and both follow. A finished workout ticks the day.' : 'Pick the days you’ll train. A finished workout ticks the day.'}>
        <${DayPicker} days=${days.length || f.perWeek < 7 ? days : [0, 1, 2, 3, 4, 5, 6]} onToggle=${toggleGymDay} label="Train on" />
      <//>`}

      ${f.type === 'habit' && !gym && html`<${Group} header="How often">
        <div class="pad"><${Segmented} small options=${[{ value: 'daily', label: 'Every day' }, { value: 'days', label: 'Set days' }, { value: 'times', label: 'Times a week' }]} value=${often} onChange=${setOftenMode} /></div>
        ${often === 'days' && html`<${DayPicker} days=${days} onToggle=${toggleHabitDay} label="On" />`}
        ${often === 'times' && html`<div class="row stepper-row">
          <span class="row-main"><span class="row-title">${f.perWeek}× a week</span><span class="row-sub">On any days</span></span>
          <div class="stepper" role="group" aria-label="Times a week">
            <button type="button" disabled=${f.perWeek <= 1} onClick=${() => { haptic(); set({ perWeek: Math.max(1, f.perWeek - 1) }); }} aria-label="Fewer"><svg viewBox="0 0 24 24"><path d="M6 12h12"/></svg></button>
            <i></i>
            <button type="button" disabled=${f.perWeek >= 6} onClick=${() => { haptic(); set({ perWeek: Math.min(6, f.perWeek + 1) }); }} aria-label="More"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg></button>
          </div>
        </div>`}
      <//>`}

      ${f.type === 'habit' && html`<${Group}>
        <div class="row">
          <span class="row-main"><span class="row-title">Daily amount</span>
            <span class="row-sub">${amtOn ? 'Log how much each day. Reaching it ticks the day.' : 'Like 2,000 ml of water or 10,000 steps'}</span></span>
          <${Toggle} on=${amtOn} label="Daily amount" onChange=${(v) => { haptic(); setAmtOn(v); if (v && !f.dailyUnit) set(/water|drink|hydrat/i.test(f.name) ? { dailyUnit: 'ml', dailyTarget: f.dailyTarget || 2000 } : /step|walk/i.test(f.name) ? { dailyUnit: 'steps', dailyTarget: f.dailyTarget || 10000 } : {}); }} />
        </div>
        ${amtOn && html`<${Field} label="Each day"><input type="number" inputmode="decimal" step="any" min="0" placeholder="2000" value=${f.dailyTarget} onInput=${(e) => set({ dailyTarget: e.target.value })} aria-label="Daily amount" /><//>
          <${Field} label="Unit"><input placeholder="ml, steps, pages…" maxlength="12" value=${f.dailyUnit} onInput=${(e) => set({ dailyUnit: e.target.value })} aria-label="Unit" /><//>`}
        <div class="row">
          <span class="row-main"><span class="row-title">Reminder</span>
            <span class="row-sub">${f.remindAt ? (days.length ? 'Only on its days, unless it’s ticked' : f.perWeek >= 7 ? 'Every day, unless it’s ticked' : 'Only on days you still need it') : 'A reminder at a time you choose'}</span></span>
          ${f.remindAt && html`<input type="time" class="time-in" value=${f.remindAt} onChange=${(e) => e.target.value && set({ remindAt: e.target.value })} />`}
          <${Toggle} on=${!!f.remindAt} label="Reminder" onChange=${(v) => set({ remindAt: v ? '18:00' : '' })} />
        </div>
      <//>`}

      ${f.type === 'numeric' && html`<${Group} header="What are you counting?">
        <div class="pad"><${Segmented} small options=${[{ value: 'sum', label: 'Add up' }, { value: 'level', label: 'Reach' }, { value: 'money', label: '£ Saved' }, { value: 'weight', label: 'Weight' }]}
          value=${track} onChange=${setTrack} /></div>
        ${!f.auto && track !== 'money' && html`<${Field} label="Unit"><input placeholder="km, books, hours…" value=${f.unit} onInput=${(e) => set({ unit: e.target.value })} /><//>`}
        ${(track === 'level' || track === 'weight') && html`<${Field} label="Starting at"><input type="number" inputmode="decimal" step="any" placeholder="0" value=${f.startValue} onInput=${(e) => set({ startValue: e.target.value })} /><//>`}
        <${Field} label="Target"><input type="number" inputmode="decimal" step="any" placeholder=${track === 'money' ? '1000' : '100'} value=${f.target} onInput=${(e) => set({ target: e.target.value })} /><//>
      <//>`}
      ${f.type === 'quit' && html`<${Group} header="Which one?"><div class="pad"><${Segmented} options=${s.quits.map((q) => ({ value: q.id, label: q.label }))} value=${f.quitId} onChange=${(v) => set({ quitId: v })} /></div><//>`}

      <${Group} header="Deadline">
        <div class="pad"><${Segmented} options=${[{ value: '2027', label: 'End of 2027' }, { value: 'date', label: 'Pick a date' }]} value=${f.period} onChange=${(v) => set({ period: v })} /></div>
        ${f.period === 'date' && html`<${Field} label="Finish by"><input type="date" value=${f.end} min=${S.dayKey()} onInput=${(e) => set({ end: e.target.value })} /><//>`}
      <//>

      <${Group}>
        <button class="row tap" aria-expanded=${lookOpen} onClick=${() => setLookOpen(!lookOpen)}>
          <span class="row-main"><span class="row-title">Look</span><span class="row-sub">${catById(f.category).label} · ${iconFor(f)?.l || 'Icon'}</span></span>
          <span class=${`row-chev goal-look-chev ${lookOpen ? 'open' : ''}`}>${Icon.chevron()}</span>
        </button>
        ${lookOpen && html`
          <div class="icon-grid" style=${`--c:${f.color}`}>${GOAL_ICONS.map((x) => html`<button key=${x.k} class=${`gi-btn ${iconFor(f)?.k === x.k ? 'on' : ''}`} aria-label=${x.l} aria-pressed=${iconFor(f)?.k === x.k} onClick=${() => pickLook({ icon: x.k, emoji: x.e })}>${x.s()}</button>`)}</div>
          <div class="swatches">${COLORS.map((c) => html`<button class=${`sw ${f.color === c ? 'on' : ''}`} style="--c:${c}" aria-label=${c} onClick=${() => pickLook({ color: c })}></button>`)}</div>
          <div class="chip-row goal-look-cats">${CATEGORIES.map((c) => html`<button class=${`chip big ${f.category === c.id ? 'on' : ''}`} style="--c:${c.color}" onClick=${() => pickLook({ category: c.id })}>${c.label}</button>`)}</div>`}
      <//>
      <button class="btn btn-primary block big" disabled=${!valid} onClick=${save}>${isEdit ? Icon.check() : Icon.plus()} ${isEdit ? 'Save Changes' : 'Add Goal'}</button>
    </div>`;
}

export function openNewYear() { openSheet((close) => html`<${NewYear} close=${close} />`, { tall: true }); }

export function NewYear({ close }) {
  const s = S.getState();
  const toNY = Math.ceil((NEW_YEAR - Date.now()) / DAY);
  const added = new Set(s.goals.map((g) => g.preset).filter(Boolean));
  const quickAdd = (p) => {
    // A gym goal needs training days: with no workout plan yet, pick them first
    if (p.key === 'gym' && !S.planDays(s).length) { openGoalEditor({ ...p.make(s), preset: p.key }); return; }
    haptic(15);
    S.update((d) => d.goals.push({ ticks: [], entries: [], ...p.make(d), preset: p.key, id: S.uid(), start: S.dayKey(), createdAt: new Date().toISOString() }));
    toast('Added to your goals');
  };
  // Untick: take it back off. Ask first if it already has progress.
  const removePreset = (p) => {
    const g = S.getState().goals.find((x) => x.preset === p.key);
    if (!g) return;
    const drop = () => { haptic(10); S.update((d) => { d.goals = d.goals.filter((x) => x.preset !== p.key); }); toast('Removed from your goals'); };
    if ((g.ticks || []).length || (g.entries || []).length || g.done) {
      confirmSheet({ title: 'Remove goal', text: `Remove “${g.name}”? Its progress so far will be deleted.`, confirm: 'Remove', onConfirm: drop });
    } else drop();
  };
  const desc = (g) => g.type === 'habit' ? (S.habitDaysText(g) ? `Habit · ${S.habitDaysText(g)}` : `${g.perWeek >= 7 ? 'Daily' : g.perWeek + '× a week'} habit`)
    : g.type === 'numeric' ? (g.unit === '£' ? `Log what you save · target £${Number(g.target).toLocaleString('en-GB')}` : g.auto === 'weight' ? `Target ${g.target} kg · edit to suit you` : `Target · ${g.target} ${g.unit}`)
      : g.type === 'quit' ? 'Linked to your quit counter' : 'One-off milestone';
  return html`
    <${SheetBar} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <div class="ny-hero">
        <div class="ny-year xl">2027</div>
        <div class="ny-t">A new standard.</div>
        <p class="muted">${toNY > 0 ? `${toNY} days until 1 January. ` : ''}Tap <b>+</b> to add a goal as it is (tap the tick to remove it), or tap a goal to change it first.</p>
      </div>
      ${CATEGORIES.map((c) => {
        const items = [...quitPresets(s), ...PRESETS].filter((p) => p.make(s).category === c.id);
        if (!items.length) return null;
        return html`<${Group} key=${c.id} header=${c.label}>
          ${items.map((p) => {
            const g = p.make(s);
            const has = added.has(p.key);
            const mine = s.goals.find((x) => x.preset === p.key);
            return html`<div class="row tap" key=${p.key} role="button" onClick=${() => (mine ? openGoalDetail(mine.id) : openGoalEditor({ ...g, preset: p.key }))}>
              <span class="row-ic tinted" style=${`--c:${g.color}`}><${GoalIcon} g=${g} /></span>
              <span class="row-main"><span class="row-title">${g.name}</span><span class="row-sub">${desc(g)}</span></span>
              <button class="add-pill ${has ? 'on' : ''}" aria-pressed=${has} aria-label=${has ? `Remove ${g.name}` : `Add ${g.name}`}
                onClick=${(e) => { e.stopPropagation(); has ? removePreset(p) : quickAdd(p); }}>${has ? Icon.check() : Icon.plus()}</button>
            </div>`;
          })}
        <//>`;
      })}
    </div>`;
}
