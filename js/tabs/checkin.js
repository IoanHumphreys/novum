// Check-in tab: a quick daily log in tidy cards (mood, cravings, sleep, notes, habits), a 7-day strip of
// moods, and the full month calendar on its own screen.
import { useState, useEffect } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import { GoalIcon, iconFor } from '../goal-icons.js';
import { html, haptic, Icon, Page, openSheet, SheetBar } from '../ui.js';
import { MOODS, MOOD_COLORS } from '../content.js';
import { pad2, typeText, toggleTick, NoteBox, SLEEP, SLEEP_COLORS } from '../shared.js';
import { SosButton } from '../sos.js';

const cravingWord = (v) => (v == null ? 'Not logged' : v === 0 ? 'None' : v <= 3 ? 'Mild' : v <= 6 ? 'Noticeable' : v <= 8 ? 'Strong' : 'Intense');
const Moon = () => iconFor({ icon: 'moon' })?.s();

export function CheckIn({ s }) {
  const todayKey = S.dayKey();
  const [day, setDay] = useState(todayKey);
  const entry = s.checkins[day] || {};
  const set = (patch) => S.update((d) => { d.checkins[day] = { ...(d.checkins[day] || {}), ...patch, t: Date.now() }; });
  const shift = (n) => { const k = S.dayKey(S.addDays(S.parseDay(day), n)); if (k <= todayKey) { haptic(); setDay(k); } };
  const isToday = day === todayKey;
  const habits = s.goals.filter((g) => g.type === 'habit');
  const mood = entry.mood;
  const pick = (k) => { setDay(k); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return html`<${Page} title="Check-in">
    <div class="ci-day">
      <button class="icon-btn" onClick=${() => shift(-1)} aria-label="Previous day">${Icon.left()}</button>
      <div class="ci-day-t"><b>${isToday ? 'Today' : S.fmtDate(day, { weekday: 'long' })}</b><span>${S.fmtDate(day, { day: 'numeric', month: 'long' })}</span></div>
      <button class="icon-btn" onClick=${() => shift(1)} disabled=${isToday} aria-label="Next day">${Icon.chevron()}</button>
    </div>

    <div class="card ci-mood ${mood ? 'set' : ''}" style=${mood ? `--mc:${MOOD_COLORS[mood - 1]}` : ''}>
      <div class="ci-h"><span>${isToday ? 'How are you feeling?' : 'How were you feeling?'}</span>
        ${mood && html`<span class="ci-done">${Icon.check()} ${isToday ? 'Checked in' : 'Logged'}</span>`}</div>
      <div class="ci-moods">
        ${MOODS.map((m, i) => html`<button key=${m.v} class="ci-m ${mood === m.v ? 'on' : ''}" style=${`--c:${MOOD_COLORS[i]}`} onClick=${() => { haptic(10); set({ mood: m.v }); }} aria-pressed=${mood === m.v}>
          <span class="ci-m-e">${m.e}</span><span class="ci-m-l">${m.l}</span></button>`)}
      </div>
    </div>

    ${s.quits.length > 0 && html`<div class="ci-sos"><${SosButton} compact /></div>`}

    ${s.quits.length > 0 && html`<div class="card ci-card">
      <div class="ci-h"><span>Cravings</span><small>0 none · 10 strongest</small></div>
      ${s.quits.map((q) => html`<div class="slider-row ci-slider" key=${q.id}>
        <div class="slider-top"><span>${q.emoji} ${q.label}</span><span class="slider-v" style=${`--c:${q.color}`}><b>${entry[q.id] ?? '–'}</b> ${cravingWord(entry[q.id])}</span></div>
        <input type="range" min="0" max="10" step="1" value=${entry[q.id] ?? 0} style="--c:${q.color};--p:${((entry[q.id] ?? 0) / 10) * 100}%"
          class=${entry[q.id] == null ? 'unset' : ''} aria-label=${`${q.label} craving`}
          onInput=${(e) => { const v = +e.target.value; if (v !== entry[q.id]) { haptic(4); set({ [q.id]: v }); } }} />
      </div>`)}
    </div>`}

    <div class="card ci-card">
      <div class="ci-h"><span>Sleep last night</span></div>
      <div class="ci-sleep">
        ${SLEEP.map((l, i) => html`<button key=${l} class="ci-s ${entry.sleep === i + 1 ? 'on' : ''}" style=${`--c:${SLEEP_COLORS[i]}`} aria-pressed=${entry.sleep === i + 1}
          onClick=${() => { haptic(8); set({ sleep: entry.sleep === i + 1 ? undefined : i + 1 }); }}><span class="ci-s-ic"><${Moon} /></span><small>${l}</small></button>`)}
      </div>
    </div>

    <div class="card ci-card ci-notes">
      <div class="ci-h"><span>Notes</span><small>Optional</small></div>
      <${NoteBox} key=${day} value=${entry.note || ''} onSave=${(note) => set({ note })} />
    </div>

    ${habits.length > 0 && html`<div class="card list ci-habits">
      <div class="ci-h pad-h"><span>${isToday ? 'Habits today' : 'Habits that day'}</span></div>
      ${habits.map((g) => {
        const done = (g.ticks || []).includes(day);
        return html`<div class="row" key=${g.id}>
          <span class="row-ic tinted" style=${`--c:${g.color}`}><${GoalIcon} g=${g} /></span>
          <span class="row-main"><span class="row-title">${g.name}</span><span class="row-sub">${typeText(g)}</span></span>
          <button class="tick ${done ? 'on' : ''}" style="--c:${g.color}" aria-pressed=${done} onClick=${() => toggleTick(g.id, day)}>${Icon.check()}</button>
        </div>`;
      })}
    </div>`}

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
          <i>${m ? MOODS[m - 1].e : ''}</i>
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
