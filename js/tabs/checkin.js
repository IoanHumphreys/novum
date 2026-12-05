// Check-in tab: a quick daily log on one calm panel (mood, cravings, sleep, notes, habits), the craving SOS button, a 7-day strip of
// moods, and the full month calendar on its own screen.
import { useState, useEffect } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import { GoalIcon } from '../goal-icons.js';
import { html, haptic, Icon, Page, openSheet, SheetBar, lazyOpen } from '../ui.js';
import { MOODS, MOOD_COLORS } from '../content.js';
import { pad2, typeText, toggleTick, NoteBox, SLEEP, SLEEP_COLORS, MoodFace } from '../shared.js';
import { hasAmount, amountText, QuickAdd, openAmount } from '../amounts.js';
// SOS loads when it's opened (keeps it out of start-up)
const openSos = lazyOpen(() => import('../sos.js'), 'openSos');

const cravingWord = (v) => (v == null ? 'Not logged' : v === 0 ? 'None' : v <= 3 ? 'Mild' : v <= 6 ? 'Noticeable' : v <= 8 ? 'Strong' : 'Intense');
// Craving colour: green when calm, through amber, to red when intense
const cravingColor = (v) => (v == null ? '#8A93A6' : v <= 2 ? '#30D158' : v <= 4 ? '#A8D84A' : v <= 6 ? '#FFD60A' : v <= 8 ? '#FF9F0A' : '#FF453A');
// Cravings in five steps, like the sleep row: a wave in a circle that grows from flat (None) to big (Intense).
// Saved as 0, 2, 5, 7 or 10 on the 0-10 scale the charts use; an older in-between number lights up its nearest step.
const CRAVE_STEPS = [{ l: 'None', v: 0 }, { l: 'Mild', v: 2 }, { l: 'Noticeable', v: 5 }, { l: 'Strong', v: 7 }, { l: 'Intense', v: 10 }];
const stepOf = (v) => (v == null ? -1 : v === 0 ? 0 : v <= 3 ? 1 : v <= 6 ? 2 : v <= 8 ? 3 : 4);
const WAVE_AMP = [0, 1.6, 3, 4.4, 5.8];
function Wave({ level }) {
  const a = WAVE_AMP[level];
  return html`<svg class="ci-moon ci-wave" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <path d=${`M5.6 12 q2.1 ${-a} 4.27 0 t4.27 0 t4.27 0`} class="ci-wave-line" />
  </svg>`;
}
// Sleep as a moon that fills in, from a thin crescent (Bad) to a full moon (Great)
let moonN = 0;
function MoonPhase({ level }) {
  const [id] = useState(() => `mp${++moonN}`);
  const f = level / 5;
  return html`<svg class="ci-moon" viewBox="0 0 24 24" aria-hidden="true">
    <defs><mask id=${id}><rect width="24" height="24" fill="#fff" />${f < 1 && html`<circle cx=${12 - 16 * f} cy="12" r="8.6" fill="#000" />`}</mask></defs>
    <circle cx="12" cy="12" r="8" class="ci-moon-dark" />
    <circle cx="12" cy="12" r="8" class="ci-moon-lit" mask=${`url(#${id})`} />
  </svg>`;
}

export function CheckIn({ s }) {
  const todayKey = S.dayKey();
  const [day, setDay] = useState(todayKey);
  const entry = s.checkins[day] || {};
  const set = (patch) => S.update((d) => { d.checkins[day] = { ...(d.checkins[day] || {}), ...patch, t: Date.now() }; });
  const shift = (n) => { const k = S.dayKey(S.addDays(S.parseDay(day), n)); if (k <= todayKey) { haptic(); setDay(k); } };
  const isToday = day === todayKey;
  const habits = s.goals.filter((g) => g.type === 'habit' && S.habitShows(g, day));
  const mood = entry.mood;
  const pick = (k) => { setDay(k); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const sec = (title, sub, kids, cls = '') => html`<section class="ci-sec ${cls}"><div class="ci-t"><b>${title}</b>${sub && html`<small>${sub}</small>`}</div>${kids}</section>`;
  return html`<${Page} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${() => shift(-1)} aria-label="Previous day">${Icon.left()}</button>
      <div class="ci-day-t"><b>${isToday ? 'Today' : S.fmtDate(day, { weekday: 'long' })}</b><span>${S.fmtDate(day, { day: 'numeric', month: 'long' })}</span></div>
      <button class="icon-btn" onClick=${() => shift(1)} disabled=${isToday} aria-label="Next day">${Icon.chevron()}</button>
    </div>

    <div class="card ci-panel">
      ${sec(isToday ? 'How are you feeling?' : 'How were you feeling?', mood ? html`<span class="ci-done">${Icon.check()} ${isToday ? 'Checked in' : 'Logged'}</span>` : '', html`
        <div class="ci-moods ${mood ? 'picked' : ''}">
          ${MOODS.map((m, i) => html`<button key=${m.v} class="ci-m ${mood === m.v ? 'on' : ''}" style=${`--c:${MOOD_COLORS[i]}`} onClick=${() => { haptic(10); set({ mood: m.v }); }} aria-pressed=${mood === m.v}>
            <${MoodFace} level=${m.v} /><span class="ci-m-l">${m.l}</span></button>`)}
        </div>`)}

      ${s.quits.length > 0 && sec('Cravings', '', s.quits.map((q) => {
        const v = entry[q.id];
        const c = cravingColor(v);
        return html`<div class="ci-crave" key=${q.id} style=${`--c:${c}`}>
          <div class="ci-crave-top"><span>${q.label}</span></div>
          <div class="ci-sleep ci-waves" role="radiogroup" aria-label=${`${q.label} craving`}>
            ${CRAVE_STEPS.map((x, i) => { const on = stepOf(v) === i; return html`<button key=${x.l} class="ci-s ${on ? 'on' : ''}" style=${`--c:${cravingColor(x.v)}`}
              role="radio" aria-checked=${on} onClick=${() => { haptic(8); set({ [q.id]: on ? undefined : x.v }); }}><${Wave} level=${i} /><small>${x.l}</small></button>`; })}
          </div>
        </div>`;
      }))}

      ${sec('Sleep last night', '', html`<div class="ci-sleep">
        ${SLEEP.map((l, i) => html`<button key=${l} class="ci-s ${entry.sleep === i + 1 ? 'on' : ''}" style=${`--c:${SLEEP_COLORS[i]}`} aria-pressed=${entry.sleep === i + 1}
          onClick=${() => { haptic(8); set({ sleep: entry.sleep === i + 1 ? undefined : i + 1 }); }}><${MoonPhase} level=${i + 1} /><small>${l}</small></button>`)}
      </div>`)}

      ${sec('Notes', 'Optional', html`<div class="ci-note"><${NoteBox} key=${day} value=${entry.note || ''} onSave=${(note) => set({ note })} /></div>`)}

      ${habits.length > 0 && sec(isToday ? 'Habits today' : 'Habits that day', '', html`<div class="ci-habits">${habits.map((g) => {
        const done = (g.ticks || []).includes(day);
        return html`<div class="ci-habit" key=${g.id}>
          <span class="row-ic tinted" style=${`--c:${g.color}`}><${GoalIcon} g=${g} /></span>
          <span class="row-main"><span class="row-title">${g.name}</span><span class="row-sub">${hasAmount(g) ? amountText(g, day) : typeText(g)}</span></span>
          ${hasAmount(g) && !done ? html`<${QuickAdd} g=${g} day=${day} />` : html`<button class="tick ${done ? 'on' : ''}" style="--c:${g.color}" aria-pressed=${done} onClick=${() => (hasAmount(g) ? openAmount(g.id, day) : toggleTick(g.id, day))}>${Icon.check()}</button>`}
        </div>`;
      })}</div>`)}
    </div>

    ${s.quits.length > 0 && html`<button class="card ci-sos tap" onClick=${() => { haptic(); openSos(); }}>
      <span class="row-ic tinted" style="--c:#5AC8FA"><${GoalIcon} g=${{ icon: 'waves' }} /></span>
      <span class="row-main"><span class="row-title">Having a craving?</span><span class="row-sub">Breathe through it with SOS</span></span>
      <span class="row-chev">${Icon.chevron()}</span>
    </button>`}

    <${WeekStrip} s=${s} day=${day} onPick=${pick} />
  <//>`;
}

/* ============ THE LAST 7 DAYS ============ */
function WeekStrip({ s, day, onPick }) {
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => S.dayKey(S.addDays(today, i - 6)));
  const n = days.filter((k) => s.checkins[k]?.mood).length;
  return html`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Last 7 days</h2>
      <button class="link sm b" onClick=${() => openMonth(s, day, onPick)}>See month ${Icon.chevron()}</button></div>
    <div class="card ci-week">
      ${days.map((k) => {
        const m = s.checkins[k]?.mood;
        return html`<button key=${k} class=${`ci-wd ${k === day ? 'sel' : ''} ${m ? 'has' : ''}`} style=${m ? `--c:${MOOD_COLORS[m - 1]}` : ''}
          onClick=${() => { haptic(); onPick(k); }} aria-label=${`${S.fmtDate(k, { weekday: 'long', day: 'numeric', month: 'long' })}${m ? `, ${MOODS[m - 1].l}` : ', no check-in'}`}>
          <small>${S.fmtDate(k, { weekday: 'short' }).slice(0, 1)}</small>
          <i></i>
          <b>${S.parseDay(k).getDate()}</b>
        </button>`;
      })}
    </div>
    <p class="group-f">${n === 7 ? 'Every day this week. Brilliant.' : `${n} of the last 7 days checked in. Tap a day to see or change it.`}</p>
  </section>`;
}

function openMonth(s, day, onPick) {
  openSheet((close) => html`<${SheetBar} title="Your check-ins" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body"><${CheckinCalendar} s=${S.getState()} day=${day} onPick=${(k) => { close(); onPick(k); }} />
      <p class="group-f">Tap a day to see or change that check-in.</p></div>`, { tall: true });
}

/* ============ CHECK-IN CALENDAR ============ */
export const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function CheckinCalendar({ s, day, onPick }) {
  const today = S.dayKey();
  const [month, setMonth] = useState(day.slice(0, 7));
  useEffect(() => { setMonth(day.slice(0, 7)); }, [day.slice(0, 7)]);
  const [y, m] = month.split('-').map(Number);
  const lead = (new Date(y, m - 1, 1).getDay() + 6) % 7;
  const dim = new Date(y, m, 0).getDate();
  const shift = (n) => { const d = new Date(y, m - 1 + n, 1); const k = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`; if (k <= today.slice(0, 7)) { haptic(); setMonth(k); } };
  const logged = Object.keys(s.checkins).filter((k) => k.startsWith(month) && s.checkins[k].mood).length;
  return html`<div class="card cal">
    <div class="cal-top">
      <button class="icon-btn" onClick=${() => shift(-1)} aria-label="Previous month">${Icon.left()}</button>
      <div class="cal-t"><b>${MONTH_NAMES[m - 1]} ${y}</b><span>${logged} check-in${logged === 1 ? '' : 's'}</span></div>
      <button class="icon-btn" onClick=${() => shift(1)} disabled=${month >= today.slice(0, 7)} aria-label="Next month">${Icon.chevron()}</button>
    </div>
    <div class="cal-grid">
      ${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => html`<span class="cal-wd" key=${'w' + i}>${d}</span>`)}
      ${Array.from({ length: lead }, (_, i) => html`<span key=${'b' + i}></span>`)}
      ${Array.from({ length: dim }, (_, i) => {
        const k = `${month}-${pad2(i + 1)}`;
        const c = s.checkins[k];
        const mood = c?.mood;
        const future = k > today;
        return html`<button key=${k} class="cal-d ${mood ? 'has' : ''} ${k === today ? 'today' : ''} ${k === day ? 'sel' : ''}" disabled=${future}
          style=${mood ? `--mc:${MOOD_COLORS[mood - 1]}` : ''} aria-label=${`${S.fmtDate(k, { weekday: 'long', day: 'numeric', month: 'long' })}${mood ? `, ${MOODS[mood - 1].l}` : ''}`}
          onClick=${() => { haptic(); onPick(k); }}>${i + 1}${c?.note ? html`<i class="cal-note"></i>` : ''}</button>`;
      })}
    </div>
    <div class="cal-key">${MOODS.map((md, i) => html`<span key=${md.v}><i style="background:${MOOD_COLORS[i]}"></i>${md.l}</span>`)}</div>
  </div>`;
}
