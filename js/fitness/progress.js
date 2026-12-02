// Fitness Progress, in the same look as the main Progress page (v131): one range switch for two sections.
// Training: three totals, then one smooth blue-violet line per week or month (workouts, sets or volume) with a
// one-line summary. Muscle balance: the body diagram and a bar per muscle group. The numbers come from stats.js.
import { useState, useEffect } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import { html, openSheet, SheetBar, Segmented, LineChart } from '../ui.js';
import { GROUPS } from './data.js';
import { MuscleMap } from './body.js';
import { training, muscleSets, balance } from './stats.js';
import { volText, plural } from './parts.js';

function useApp() { const [s, setS] = useState(S.getState()); useEffect(() => S.subscribe(setS), []); return s; }

const RANGES = [{ value: '1m', label: '1 month' }, { value: '3m', label: '3 months' }, { value: '1y', label: '1 year' }, { value: 'all', label: 'All' }];
const METRICS = [
  { value: 'workouts', label: 'Workouts', fmt: (v) => String(Math.round(v)), one: 'workout', empty: 'No workouts in this range yet.' },
  { value: 'sets', label: 'Sets', fmt: (v) => String(Math.round(v)), one: 'set', empty: 'No sets logged in this range yet.' },
  { value: 'volume', label: 'Volume', fmt: (v) => volText(v), one: null, empty: 'Log weighted sets to see the weight you’ve moved.' },
];
const FULL_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// A round top for the chart: 0, half and top as the three lines (whole numbers for counts)
function topFor(max, metric) {
  if (max <= 0) return metric === 'volume' ? 1000 : 4;
  const p = 10 ** Math.floor(Math.log10(max));
  for (const k of [1, 2, 4, 5, 6, 8, 10]) { const t = k * p; if (t >= max && (metric === 'volume' || t / 2 === Math.round(t / 2))) return t; }
  return 10 * p;
}

// One plain sentence under the chart: the average per week or month, and the best one
function summary(list, metric, unit) {
  const M = METRICS.find((x) => x.value === metric);
  const total = list.reduce((a, x) => a + x[metric], 0);
  if (!total) return '';
  const avg = total / list.length;
  const best = list.reduce((b, x) => (x[metric] > b[metric] ? x : b), list[0]);
  const avgText = metric === 'volume' ? volText(avg) : `${avg < 10 ? avg.toFixed(1).replace(/\.0$/, '') : Math.round(avg)} ${M.one}${avg === 1 ? '' : 's'}`;
  const bestText = metric === 'volume' ? volText(best[metric]) : plural(best[metric], M.one);
  return `About ${avgText} a ${unit} on average. Best: ${unit === 'week' ? `the week of ${best.label}` : best.label}, with ${bestText}.`;
}

export function openFitnessProgress() { openSheet((close) => html`<${Progress} close=${close} />`, { tall: true }); }
function Progress({ close }) {
  const s = useApp();
  const [range, setRange] = useState('3m');
  const [metric, setMetric] = useState('workouts');
  const tr = training(s, range);
  const M = METRICS.find((x) => x.value === metric);
  const values = tr.list.map((x) => x[metric]);
  const top = topFor(Math.max(0, ...values), metric);
  const hasAny = values.some((v) => v > 0);
  const tips = tr.list.map((x) => (tr.unit === 'week' ? `Week of ${x.label}` : `${FULL_MONTHS[new Date(x.start).getMonth()]} ${new Date(x.start).getFullYear()}`));
  const line = summary(tr.list, metric, tr.unit);
  const per = muscleSets(s, tr.from);
  const bal = balance(per, GROUPS);
  const maxG = Math.max(1, ...bal.groups.map((g) => g.sets));
  const span = { '1m': 'the last month', '3m': 'the last 3 months', '1y': 'the last year', all: 'all time' }[range];
  return html`
    <${SheetBar} title="Progress" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body prog-sheet fpg">
      <div class="pad-b"><${Segmented} options=${RANGES} value=${range} onChange=${setRange} /></div>

      <section class="group">
        <h2 class="group-h">Training</h2>
        <div class="card chart-card fpg-card">
          <div class="fpg-stats">
            <div><b>${tr.total.workouts}</b><span>${tr.total.workouts === 1 ? 'workout' : 'workouts'}</span></div>
            <div><b>${tr.total.sets}</b><span>sets</span></div>
            <div><b>${volText(tr.total.volume)}</b><span>lifted</span></div>
          </div>
          <div class="fpg-seg"><${Segmented} options=${METRICS.map(({ value, label }) => ({ value, label }))} value=${metric} onChange=${setMetric} /></div>
          <${LineChart} key=${range + metric} keys=${tr.list.map((x) => S.dayKey(new Date(x.start)))} labels=${tr.list.map((x) => x.label)} tips=${tips}
            series=${[{ name: M.label, color: 'ai', values: hasAny ? values : values.map(() => null) }]}
            yMin=${0} yMax=${top} yTicks=${[0, top / 2, top]} yFmt=${M.fmt} height=${180} empty=${M.empty} />
          ${line && html`<p class="insight">${line}</p>`}
        </div>
      </section>

      <section class="group">
        <h2 class="group-h">Muscle balance</h2>
        <div class="card fpg-card fpg-bal">
          ${bal.groups.some((g) => g.sets) ? html`
            <div class="pg-map"><${MuscleMap} heat=${bal.heat} height=${190} /></div>
            <div class="pg-groups">${bal.groups.map((g) => html`<div class="pg-g" key=${g.id}>
              <span>${g.label}</span><span class="pg-g-bar"><i style=${`width:${(g.sets / maxG) * 100}%`}></i></span><b>${Math.round(g.sets)}</b></div>`)}</div>
            <p class="insight">${bal.low.length > 0 ? `Could use more: ${bal.low.join(', ')}. ` : ''}Sets in ${span}: the main muscle counts a full set, helpers half.</p>`
          : html`<div class="pg-empty">Log a workout to see which muscles you’re training.</div>`}
        </div>
      </section>
    </div>`;
}
