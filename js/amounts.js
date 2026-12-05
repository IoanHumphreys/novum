// Daily amounts on habits ("Drink 2 litres": 2,000 ml a day). A habit with g.dailyTarget (a number) and g.dailyUnit
// ('ml', 'steps', 'pages'…) keeps what you've logged each day in g.amounts { 'YYYY-MM-DD': n }. Reaching the target
// ticks the habit for that day, so streaks, Home, Nudges and reminders all work as before; going back under it
// takes the tick off again. Used by Home, Nudges, the check-in and the goal's own page.
import { useState, useEffect } from '../vendor/preact-htm.js';
import * as S from './store.js';
import { html, haptic, openSheet, SheetBar, toast, Icon } from './ui.js';

export const hasAmount = (g) => g?.type === 'habit' && Number(g.dailyTarget) > 0;
export const amountOf = (g, key = S.dayKey()) => Math.max(0, Number(g.amounts?.[key]) || 0);
const nf = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 1 });
export const fmtAmount = (n, unit = '') => `${nf.format(n)}${unit ? ` ${unit}` : ''}`;
// "1,250 of 2,000 ml"
export const amountText = (g, key) => `${nf.format(amountOf(g, key))} of ${fmtAmount(Number(g.dailyTarget), g.dailyUnit || '')}`;
export const amountPct = (g, key) => Math.min(1, amountOf(g, key) / Number(g.dailyTarget));

// Quick-add buttons that make sense for the unit
export function quickSteps(g) {
  const u = String(g.dailyUnit || '').toLowerCase().trim(), t = Number(g.dailyTarget) || 0;
  if (/^(ml|millilitres?|milliliters?)$/.test(u)) return [250, 500];
  if (/^(l|litres?|liters?)$/.test(u)) return [0.25, 0.5];
  if (/^steps?$/.test(u)) return [1000, 2500];
  if (/^(g|grams?)$/.test(u)) return [10, 25];
  if (/^(mins?|minutes?)$/.test(u)) return [5, 15];
  if (/^(km|miles?)$/.test(u)) return [1, 2];
  const nice = (x) => { if (x <= 1) return 1; const p = 10 ** Math.floor(Math.log10(x)); return Math.round(x / p) * p; };
  const a = nice(t / 8), b = nice(t / 4);
  return a === b ? [a] : [a, b];
}

// Add (or take off) an amount for a day; ticks the habit when the target is reached, unticks when it drops below
export function addAmount(id, by, key = S.dayKey()) {
  let reached = false, name = '';
  S.update((d) => {
    const g = d.goals.find((x) => x.id === id);
    if (!g || !hasAmount(g)) return;
    name = g.name;
    const target = Number(g.dailyTarget);
    const before = amountOf(g, key);
    const after = Math.max(0, Math.round((before + by) * 100) / 100);
    const cutoff = S.dayKey(S.addDays(new Date(), -120));
    g.amounts = Object.fromEntries(Object.entries(g.amounts || {}).filter(([k]) => k >= cutoff));
    if (after > 0) g.amounts[key] = after; else delete g.amounts[key];
    const ts = new Set(g.ticks || []);
    if (before < target && after >= target) { ts.add(key); reached = true; }
    if (before >= target && after < target) ts.delete(key);
    g.ticks = [...ts].sort();
  });
  haptic(reached ? [15, 30, 15] : 10);
  if (reached) toast(`${name}: done for today`);
}

// The small "+250" button used on cards
export function QuickAdd({ g, cls = '', day }) {
  const st = quickSteps(g)[0];
  return html`<button class=${`amt-quick ${cls}`} style=${`--c:${g.color || '#3B9BFF'}`} aria-label=${`Add ${fmtAmount(st, g.dailyUnit)} to ${g.name}`}
    onClick=${(e) => { e.stopPropagation(); addAmount(g.id, st, day || S.dayKey()); }}>+${nf.format(st)}</button>`;
}
// A thin bar showing today's progress
export const AmountBar = ({ g, key }) => html`<span class="amt-bar" style=${`--c:${g.color || '#3B9BFF'}`}><i style=${`width:${Math.round(amountPct(g, key) * 100)}%`}></i></span>`;

// The full control: total, bar, quick adds, your own amount, take some off
export function AmountPanel({ id, dayKey }) {
  const [s, setS] = useState(S.getState());
  useEffect(() => S.subscribe(setS), []);
  const [val, setVal] = useState('');
  const g = s.goals.find((x) => x.id === id);
  if (!g || !hasAmount(g)) return null;
  const key = dayKey || S.dayKey();
  const amt = amountOf(g, key), target = Number(g.dailyTarget), unit = g.dailyUnit || '';
  const left = Math.max(0, target - amt);
  const add = (n) => { if (!(n > 0)) return; addAmount(id, n, key); };
  const own = () => { const v = parseFloat(val); if (v > 0) { add(v); setVal(''); } };
  return html`<div class="card amt-panel" style=${`--c:${g.color || '#3B9BFF'}`}>
    <div class="amt-top"><b>${nf.format(amt)}</b><span>of ${fmtAmount(target, unit)}${key === S.dayKey() ? ' today' : ''}</span></div>
    <${AmountBar} g=${g} key=${key} />
    <p class="amt-left">${left > 0 ? `${fmtAmount(left, unit)} to go` : 'Target reached. Ticked for the day.'}</p>
    <div class="amt-btns">${quickSteps(g).map((n) => html`<button key=${n} class="btn amt-add" onClick=${() => add(n)}>+${fmtAmount(n, unit)}</button>`)}</div>
    <div class="amt-own">
      <input type="number" inputmode="decimal" step="any" min="0" placeholder=${`Your own amount${unit ? ` (${unit})` : ''}`} value=${val}
        onInput=${(e) => setVal(e.target.value)} onKeyDown=${(e) => e.key === 'Enter' && own()} aria-label="Your own amount" />
      <button class="btn btn-tinted sm amt-own-go" disabled=${!(parseFloat(val) > 0)} onClick=${own}>Add</button>
    </div>
    ${amt > 0 && html`<button class="link sm amt-undo" onClick=${() => { const v = parseFloat(val); addAmount(id, -(v > 0 ? v : quickSteps(g)[0]), key); setVal(''); }}>
      Take Off ${fmtAmount(parseFloat(val) > 0 ? parseFloat(val) : quickSteps(g)[0], unit)}</button>`}
  </div>`;
}

export function openAmount(id, day) {
  const g = S.getState().goals.find((x) => x.id === id);
  if (!g) return;
  openSheet((close) => html`<${SheetBar} title=${g.name} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body"><${AmountPanel} id=${id} dayKey=${day} /></div>`);
}
