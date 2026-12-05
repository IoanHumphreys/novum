// Helpers shared by several screens: dates, milestone maths, goal labels, confirm sheet, note box.
import { useState, useEffect, useRef } from '../vendor/preact-htm.js';
import * as S from './store.js';
import { html, haptic, openSheet, SheetBar, Segmented } from './ui.js';
import { MILESTONES, healthFor } from './content.js';
import * as A from './api.js';
import { GoalIcon } from './goal-icons.js';

export const DAY = 864e5;

export const pad2 = (n) => String(n).padStart(2, '0');

export const NEW_YEAR = new Date(2027, 0, 1);

/* ============ shared helpers ============ */
export function fmtLeft(days) {
  if (days < 1) { const h = Math.max(1, Math.ceil(days * 24)); return `${h} hr${h === 1 ? '' : 's'}`; }
  const d = Math.ceil(days); return `${d} day${d === 1 ? '' : 's'}`;
}

export const RING_LABEL = { 1: '1 day', 3: '3 days', 7: '1 wk', 14: '2 wks', 30: '1 mo', 90: '3 mo', 100: '100 d', 182: '6 mo', 365: '1 yr' };

// Compact time-left label for the ring centre: "14d" or "5h"
export const ringLeft = (days) => (days < 1 ? `${Math.max(1, Math.ceil(days * 24))}h` : `${Math.ceil(days)}d`);

export function milestoneInfo(days) {
  const next = MILESTONES.find((m) => m.days > days);
  const prev = [...MILESTONES].reverse().find((m) => m.days <= days);
  const from = prev ? prev.days : 0;
  return { next, prev, pct: next ? (days - from) / (next.days - from) : 1 };
}

export const firstName = () => A.getSession()?.user?.firstName || '';

// The body part each health stage is about, for the "Right now in your body" rows
export const AREA_ICON = {
  Appetite: '🍽️', Blood: '🩸', Body: '💪', Brain: '🧠', Breathing: '🌬️', Circulation: '🩸', Dreams: '💭', Energy: '⚡',
  Fitness: '🏃', Head: '🧠', Heart: '❤️', Liver: '🩺', 'Long term': '🌱', Lungs: '🫁', Mind: '🧘', Mood: '😊',
  Safety: '🛡️', Senses: '👃', 'Sleep & mood': '😴', Sleep: '😴', Stomach: '🍽️',
};
export const areaIcon = (area) => AREA_ICON[area] || '✨';

export function stageInfo(q, hours) {
  const list = healthFor(q) || [];
  const reached = list.filter((x) => x.h <= hours);
  return { current: reached[reached.length - 1], next: list.find((x) => x.h > hours) };
}

export const deadlineText = (g) => (g.period === '2027' ? (S.goalWindow(g).start < NEW_YEAR ? 'Until end of 2027' : 'All of 2027') : `By ${S.fmtDate(g.end)}`);

export const typeText = (g) => ({ habit: S.habitDaysText(g) || (g.perWeek >= 7 ? 'Daily habit' : `${g.perWeek}× a week`), numeric: 'Target', milestone: 'Milestone', quit: 'Stay quit' }[g.type]);

export function toggleTick(goalId, key = S.dayKey()) {
  haptic(12);
  S.update((d) => {
    const g = d.goals.find((x) => x.id === goalId);
    if (!g) return;
    const t = new Set(g.ticks || []);
    t.has(key) ? t.delete(key) : t.add(key);
    g.ticks = [...t].sort();
  });
}

export function confirmSheet({ title, text, confirm, danger = true, onConfirm }) {
  openSheet((close) => html`
    <${SheetBar} title=${title} right=${html`<button class="link" onClick=${close}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="confirm-text">${text}</p>
      <button class="btn ${danger ? 'btn-danger' : 'btn-primary'} block" onClick=${() => { haptic(15); onConfirm(); close(); }}>${confirm}</button>
      <button class="btn btn-plain block" onClick=${close}>Cancel</button>
    </div>`);
}

/* ============ CHECK-IN ============ */
// Saves half a second after typing stops (and on blur), not on every keystroke
// Cost of a habit: an amount and a Month / Week switch. value is the text in the box, per is 'month' or 'week'.
export function CostField({ value, per = 'month', onValue, onPer, label = 'Cost' }) {
  const v = parseFloat(value) || 0;
  const year = per === 'week' ? v * 52 : v * 12;
  return html`<div class="cost-field">
    <label class="field"><span class="field-l">${label}</span><span class="field-c"><span class="cost-pound">£</span><input type="number" inputmode="decimal" step="any" placeholder="0" value=${value} onInput=${(e) => onValue(e.target.value)} /></span></label>
    <div class="cost-per"><${Segmented} small options=${[{ value: 'week', label: 'Per week' }, { value: 'month', label: 'Per month' }]} value=${per} onChange=${(p) => {
      // Switching keeps the same spend: £15 a week becomes about £65 a month
      if (p !== per && v) onValue(String(Math.round((p === 'week' ? v / (52 / 12) : v * (52 / 12)) * 100) / 100));
      onPer(p);
    }} /></div>
    ${v > 0 && html`<p class="cost-year">${S.money(year, 0)} a year back in your pocket</p>`}
  </div>`;
}

export function NoteBox({ value, onSave }) {
  const [txt, setTxt] = useState(value);
  const t = useRef();
  const saved = useRef(value);
  const commit = (v) => { clearTimeout(t.current); if (v !== saved.current) { saved.current = v; onSave(v); } };
  useEffect(() => () => clearTimeout(t.current), []);
  return html`<textarea class="note" rows="3" placeholder="Triggers, wins, how the day went…" value=${txt}
    onInput=${(e) => { const v = e.target.value; setTxt(v); clearTimeout(t.current); t.current = setTimeout(() => commit(v), 500); }}
    onBlur=${(e) => commit(e.target.value)}></textarea>`;
}

export const SLEEP = ['Bad', 'Poor', 'OK', 'Good', 'Great'];
// One colour per kind of night (Check-in chips and Progress "Sleep and cravings")
export const SLEEP_COLORS = ['#FF453A', '#FF9F0A', '#C9A85C', '#30D158', '#5AC8FA'];

/* ============ date of birth: day / month / year wheels ============ */
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export function DobPicker({ value, onChange }) {
  const [y, m, d] = value ? value.split('-') : ['', '', ''];
  const thisYear = new Date().getFullYear();
  const years = Array.from({ length: 90 }, (_, k) => thisYear - 10 - k);
  const dim = y && m ? new Date(+y, +m, 0).getDate() : 31;
  const emit = (ny, nm, nd) => {
    if (ny && nm && nd) {
      const maxD = new Date(+ny, +nm, 0).getDate();
      onChange(`${ny}-${nm}-${String(Math.min(+nd, maxD)).padStart(2, '0')}`);
    } else onChange(`${ny || ''}-${nm || ''}-${nd || ''}`);
  };
  const sel = (label, val, opts, on, cls) => html`<label class="dob-f ${cls} ${val ? 'set' : ''}">
    <span class="dob-l">${label}</span>
    <select value=${val} onChange=${(e) => { haptic(4); on(e.target.value); }}>
      <option value="" disabled selected=${!val}>${label}</option>
      ${opts.map((o) => html`<option value=${o.v}>${o.t}</option>`)}
    </select>
    <span class="dob-v">${val ? opts.find((o) => o.v === val)?.t : '–'}</span>
  </label>`;
  return html`<div class="dob">
    ${sel('Day', d, Array.from({ length: dim }, (_, k) => ({ v: String(k + 1).padStart(2, '0'), t: String(k + 1) })), (v) => emit(y, m, v), 'dob-d')}
    ${sel('Month', m, MONTHS.map((t, k) => ({ v: String(k + 1).padStart(2, '0'), t })), (v) => emit(y, v, d), 'dob-m')}
    ${sel('Year', y, years.map((v) => ({ v: String(v), t: String(v) })), (v) => emit(v, m, d), 'dob-y')}
  </div>`;
}

// Mood as a simple drawn face (same style as the sleep moons): the mouth goes from a frown (Awful) to a big smile (Great).
// Coloured by CSS: grey until it's the one picked (Check-in), or in the mood's colour via --c (Home).
const MOUTHS = ['M8 16.6q4-3.6 8 0', 'M8.6 16q3.4-1.8 6.8 0', 'M8.6 15.4h6.8', 'M8.6 14.4q3.4 2.6 6.8 0', 'M8 13.8q4 4.6 8 0'];
export function MoodFace({ level }) {
  return html`<svg class="ci-face" viewBox="0 0 24 24" aria-hidden="true">
    <circle class="cf-head" cx="12" cy="12" r="9" />
    <circle class="cf-eye" cx="9" cy="10" r="1.2" /><circle class="cf-eye" cx="15" cy="10" r="1.2" />
    <path class="cf-mouth" d=${MOUTHS[level - 1]} />
  </svg>`;
}

// Line icons instead of emoji (emoji looked cheap next to the calm cards): one for each kind of quit, and one for
// each part of the body the health timeline talks about. Drawn in currentColor, so a tinted box colours them.
const QUIT_ICON = { vape: 'wind', weed: 'leaf', cigarettes: 'cigarette-off', alcohol: 'wine-off', gambling: 'shield-check', snus: 'shield-check', energy: 'zap', other: 'sparkles' };
export const QuitIcon = ({ q }) => html`<${GoalIcon} g=${{ icon: QUIT_ICON[q?.kind] || 'sparkles' }} />`;
const AREA_LINE = {
  Appetite: 'utensils', Blood: 'heart-pulse', Body: 'dumbbell', Brain: 'brain', Breathing: 'wind', Circulation: 'heart-pulse', Dreams: 'moon',
  Energy: 'zap', Fitness: 'footprints', Head: 'brain', Heart: 'heart', Liver: 'shield-check', 'Long term': 'sprout', Lungs: 'wind', Mind: 'brain',
  Mood: 'smile', Safety: 'shield-check', Senses: 'sparkles', 'Sleep & mood': 'bed', Sleep: 'bed', Stomach: 'utensils',
};
export const AreaIcon = ({ area }) => html`<${GoalIcon} g=${{ icon: AREA_LINE[area] || 'sprout' }} />`;
