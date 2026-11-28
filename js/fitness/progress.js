// Fitness Progress: one range switch (1M / 3M / 1Y / All) for three cards: training per week or month
// (sessions, sets, volume or distance), muscle balance on the body diagram, and pace over time.
// The numbers come from stats.js; the two small charts are drawn here.
import { useState, useEffect, useRef } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import { html, haptic, openSheet, SheetBar, Segmented } from '../ui.js';
import { GROUPS } from './data.js';
import { MuscleMap } from './body.js';
import { RANGES, training, muscleSets, balance, paceTrend, paceKinds } from './stats.js';
import { unitOf, distText, clock, kindOf } from './geo.js';
import { volText, plural } from './parts.js';
import { openSession } from './cardio.js';

function useApp() { const [s, setS] = useState(S.getState()); useEffect(() => S.subscribe(setS), []); return s; }
function useWidth(fallback = 320) {
  const ref = useRef();
  const [w, setW] = useState(fallback);
  useEffect(() => {
    const el = ref.current; if (!el) return undefined;
    const set = () => setW(Math.round(el.clientWidth) || fallback); set();
    if (!window.ResizeObserver) return undefined;
    const ro = new ResizeObserver(set); ro.observe(el); return () => ro.disconnect();
  }, []);
  return [ref, w];
}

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

/* ---------- pace chart: one dot per session, faster is higher ---------- */
function PaceChart({ list, color, pace, U, onOpen }) {
  const [ref, w] = useWidth();
  const [sel, setSel] = useState(null);
  const h = 170, P = { l: 44, r: 12, t: 14, b: 22 };
  const vals = list.map((x) => (pace ? x.pace : 3600 / x.pace)); // pace: lower is better; speed: higher is better
  let lo = Math.min(...vals), hi = Math.max(...vals);
  if (hi - lo < (pace ? 20 : 1)) { const mid = (hi + lo) / 2; lo = mid - (pace ? 10 : 0.5); hi = mid + (pace ? 10 : 0.5); }
  const pad = (hi - lo) * 0.12; lo -= pad; hi += pad;
  const iw = Math.max(10, w - P.l - P.r), ih = h - P.t - P.b;
  const t0 = list[0].at, t1 = list[list.length - 1].at;
  const x = (t) => P.l + (t1 === t0 ? iw / 2 : ((t - t0) / (t1 - t0)) * iw);
  // Faster at the top: for pace the smallest number is at the top, for speed the biggest
  const y = (v) => P.t + (pace ? (v - lo) / (hi - lo) : (hi - v) / (hi - lo)) * ih;
  const fmt = (v) => (pace ? clock(v) : v.toFixed(1));
  const pts = list.map((p, i) => [x(p.at), y(vals[i])]);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('');
  const ticks = [pace ? lo + (hi - lo) * 0.1 : hi - (hi - lo) * 0.1, (lo + hi) / 2, pace ? hi - (hi - lo) * 0.1 : lo + (hi - lo) * 0.1];
  const pick = sel ?? list.length - 1;
  const p = list[pick];
  return html`<div class="pg-pace" ref=${ref}>
    <button class="pg-tip link-tip" onClick=${() => onOpen(p.id)}>
      <b>${fmt(vals[pick])}<small> ${pace ? `/${U.l}` : U.speed}</small></b>
      <span>${S.fmtDate(new Date(p.at), { day: 'numeric', month: 'short' })} · ${distText(p.m, U)} ${U.l} · open ›</span>
    </button>
    <svg width=${w} height=${h} role="img" aria-label="Pace over time">
      ${ticks.map((t) => html`<g><line x1=${P.l} x2=${P.l + iw} y1=${y(t)} y2=${y(t)} class="grid" /><text x=${P.l - 8} y=${y(t) + 4} class="axis" text-anchor="end">${fmt(t)}</text></g>`)}
      <text x=${P.l} y=${h - 4} class="axis">${S.fmtDate(new Date(t0), { day: 'numeric', month: 'short' })}</text>
      ${t1 !== t0 && html`<text x=${P.l + iw} y=${h - 4} class="axis" text-anchor="end">${S.fmtDate(new Date(t1), { day: 'numeric', month: 'short' })}</text>`}
      <text x=${P.l + iw} y=${P.t - 2} class="axis pg-faster" text-anchor="end">faster ↑</text>
      ${list.length > 1 && html`<path d=${d} fill="none" stroke=${color} stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" opacity=".75" />`}
      ${pts.map((q, i) => html`<circle key=${list[i].id} cx=${q[0]} cy=${q[1]} r=${i === pick ? 7 : 4.5} fill=${i === pick ? color : 'var(--card)'} stroke=${color} stroke-width="2.5"
        class="pg-dot" onClick=${() => { haptic(4); setSel(i); }} />`)}
    </svg>
  </div>`;
}

/* ---------- the screen ---------- */
const METRICS = [
  { value: 'sessions', label: 'Sessions', fmt: (v) => plural(v, 'session'), empty: 'No workouts or cardio in this range yet.' },
  { value: 'sets', label: 'Sets', fmt: (v) => plural(v, 'set'), empty: 'No sets logged in this range yet.' },
  { value: 'volume', label: 'Volume', fmt: (v) => volText(v), empty: 'Log weighted sets to see the weight you’ve moved.' },
  { value: 'm', label: 'Distance', fmt: null, empty: 'Record a run, walk or ride to see your distance.' },
];

export function openFitnessProgress() { openSheet((close) => html`<${Progress} close=${close} />`, { tall: true }); }
function Progress({ close }) {
  const s = useApp();
  const U = unitOf(s);
  const [range, setRange] = useState('3m');
  const [metric, setMetric] = useState('sessions');
  const kinds = paceKinds(s);
  const [kind, setKind] = useState(kinds[0]?.k || 'run');
  const tr = training(s, range);
  const M = METRICS.find((x) => x.value === metric);
  const fmt = M.value === 'm' ? (v) => `${distText(v, U)} ${U.l}` : M.fmt;
  const per = muscleSets(s, tr.from);
  const bal = balance(per, GROUPS);
  // The kind shown: the one picked, if it has sessions to chart
  const kk = kinds.some((x) => x.k === kind) ? kind : (kinds[0]?.k || 'run');
  const K = kindOf(kk);
  const pt = paceTrend(s, kk, tr.from, U.m);
  const maxG = Math.max(1, ...bal.groups.map((g) => g.sets));
  const span = { '1m': 'the last month', '3m': 'the last 3 months', '1y': 'the last year', all: 'all time' }[range];
  return html`
    <${SheetBar} title="Progress" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body pg">
      <div class="pad-b"><${Segmented} options=${RANGES} value=${range} onChange=${setRange} /></div>

      <div class="card pg-card">
        <div class="ci-h"><span>Training</span><small>${span}</small></div>
        <div class="fx-wstats" style="--n:4">
          <div><b>${tr.total.sessions}</b><span>${tr.total.sessions === 1 ? 'session' : 'sessions'}</span></div>
          <div><b>${tr.total.sets}</b><span>sets</span></div>
          <div><b>${volText(tr.total.volume)}</b><span>lifted</span></div>
          <div><b>${distText(tr.total.m, U)}</b><span>${U.l}</span></div>
        </div>
        <div class="pg-chips">${METRICS.map((x) => html`<button key=${x.value} class="chip sm ${metric === x.value ? 'on' : ''}" style="--c:#30D158" onClick=${() => { haptic(); setMetric(x.value); }}>${x.label}</button>`)}</div>
        <${Bars} key=${range + metric} items=${tr.list.map((x) => ({ label: x.label, v: x[metric] }))} fmt=${fmt} color="#30D158" empty=${M.empty} />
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

      <div class="card pg-card">
        <div class="ci-h"><span>${K.pace ? 'Pace' : 'Speed'}</span><small>${span}</small></div>
        ${kinds.length > 1 && html`<div class="pad-b"><${Segmented} small options=${kinds.map((x) => ({ value: x.k, label: `${x.e} ${x.l}` }))} value=${kk} onChange=${setKind} /></div>`}
        ${pt.list.length ? html`
          <${PaceChart} key=${range + kk + U.l} list=${pt.list} color=${K.c} pace=${K.pace} U=${U} onOpen=${openSession} />
          <div class="pg-pace-sum">
            <div><span>Best</span><b>${K.pace ? clock(pt.best.pace) : (3600 / pt.best.pace).toFixed(1)}<small> ${K.pace ? `/${U.l}` : U.speed}</small></b></div>
            ${pt.change && html`<div><span>${pt.change.to < pt.change.from ? 'Faster by' : 'Slower by'}</span>
              <b class=${pt.change.to < pt.change.from ? 'up' : 'down'}>${K.pace ? clock(Math.abs(pt.change.from - pt.change.to)) : Math.abs(3600 / pt.change.to - 3600 / pt.change.from).toFixed(1)}<small> ${K.pace ? `/${U.l}` : U.speed}</small></b></div>`}
            <div><span>${K.l}s</span><b>${pt.list.length}</b></div>
          </div>
          ${pt.change && html`<p class="pg-foot">“${pt.change.to < pt.change.from ? 'Faster' : 'Slower'} by” compares your latest third of sessions with your first third.</p>`}`
        : html`<div class="pg-empty">${kinds.length ? 'No sessions of 400 m or more in this range.' : 'Record a run, walk or ride to see your pace over time.'}</div>`}
      </div>
    </div>`;
}
