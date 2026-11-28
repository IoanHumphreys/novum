// Fitness Progress: one range switch (1M / 3M / 1Y / All) for two cards: training per week or month
// (workouts, sets or volume) and muscle balance on the body diagram. The numbers come from stats.js.
import { useState, useEffect } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import { html, haptic, openSheet, SheetBar, Segmented } from '../ui.js';
import { GROUPS } from './data.js';
import { MuscleMap } from './body.js';
import { RANGES, training, muscleSets, balance } from './stats.js';
import { volText, plural } from './parts.js';

function useApp() { const [s, setS] = useState(S.getState()); useEffect(() => S.subscribe(setS), []); return s; }
/* ---------- bar chart: one bar per week or month; tap a bar to see its number ---------- */
function Bars({ items, fmt, color, empty }) {
  const [sel, setSel] = useState(null);
  const max = Math.max(0, ...items.map((x) => x.v));
  const every = Math.max(1, Math.ceil(items.length / 6)); // label about six bars
  const pick = sel ?? (items.length - 1);
  if (!max) return html`<div class="pg-empty">${empty}</div>`;
  return html`<div class="pg-bars-wrap">
    <div class="pg-tip"><b>${fmt(items[pick].v)}</b><span>${items[pick].label}${sel == null ? ' (latest)' : ''}</span></div>
    <div class="pg-bars" style=${`--c:${color}`}>
      ${items.map((x, i) => html`<button key=${x.label + i} class="pg-bar ${i === pick ? 'on' : ''}" aria-label=${`${x.label}: ${fmt(x.v)}`}
        onClick=${() => { haptic(4); setSel(i === sel ? null : i); }}>
        <i style=${`height:${x.v ? Math.max(4, (x.v / max) * 100) : 0}%`}></i>
        <small>${i % every === (items.length - 1) % every ? x.label : ''}</small>
      </button>`)}
    </div>
  </div>`;
}

/* ---------- the screen ---------- */
const METRICS = [
  { value: 'workouts', label: 'Workouts', fmt: (v) => plural(v, 'workout'), empty: 'No workouts in this range yet.' },
  { value: 'sets', label: 'Sets', fmt: (v) => plural(v, 'set'), empty: 'No sets logged in this range yet.' },
  { value: 'volume', label: 'Volume', fmt: (v) => volText(v), empty: 'Log weighted sets to see the weight you’ve moved.' },
];

export function openFitnessProgress() { openSheet((close) => html`<${Progress} close=${close} />`, { tall: true }); }
function Progress({ close }) {
  const s = useApp();
  const [range, setRange] = useState('3m');
  const [metric, setMetric] = useState('workouts');
  const tr = training(s, range);
  const M = METRICS.find((x) => x.value === metric);
  const per = muscleSets(s, tr.from);
  const bal = balance(per, GROUPS);
  const maxG = Math.max(1, ...bal.groups.map((g) => g.sets));
  const span = { '1m': 'the last month', '3m': 'the last 3 months', '1y': 'the last year', all: 'all time' }[range];
  return html`
    <${SheetBar} title="Progress" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body pg">
      <div class="pad-b"><${Segmented} options=${RANGES} value=${range} onChange=${setRange} /></div>

      <div class="card pg-card">
        <div class="ci-h"><span>Training</span><small>${span}</small></div>
        <div class="fx-wstats" style="--n:3">
          <div><b>${tr.total.workouts}</b><span>${tr.total.workouts === 1 ? 'workout' : 'workouts'}</span></div>
          <div><b>${tr.total.sets}</b><span>sets</span></div>
          <div><b>${volText(tr.total.volume)}</b><span>lifted</span></div>
        </div>
        <div class="pg-chips">${METRICS.map((x) => html`<button key=${x.value} class="chip sm ${metric === x.value ? 'on' : ''}" style="--c:#30D158" onClick=${() => { haptic(); setMetric(x.value); }}>${x.label}</button>`)}</div>
        <${Bars} key=${range + metric} items=${tr.list.map((x) => ({ label: x.label, v: x[metric] }))} fmt=${M.fmt} color="#30D158" empty=${M.empty} />
        <p class="pg-foot">Per ${tr.unit}. Tap a bar for its number.</p>
      </div>

      <div class="card pg-card">
        <div class="ci-h"><span>Muscle balance</span><small>sets, ${span}</small></div>
        ${bal.groups.some((g) => g.sets) ? html`
          <div class="pg-map"><${MuscleMap} heat=${bal.heat} height=${190} /></div>
          <div class="pg-groups">${bal.groups.map((g) => html`<div class="pg-g" key=${g.id}>
            <span>${g.label}</span><span class="pg-g-bar"><i style=${`width:${(g.sets / maxG) * 100}%`}></i></span><b>${g.sets}</b></div>`)}</div>
          ${bal.low.length > 0 && html`<p class="pg-note">Could use more: <b>${bal.low.join(', ')}</b>. Main muscle counts a full set, helpers half.</p>`}`
        : html`<div class="pg-empty">Log a workout to see which muscles you’re training.</div>`}
      </div>

    </div>`;
}
