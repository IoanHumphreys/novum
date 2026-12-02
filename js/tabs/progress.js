// Progress (opened from the Profile card as its own screen): Rewind, your week, 2027 at a glance (once you have 2027 goals), your numbers, charts and craving patterns.
import { useState, useEffect } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import { html, haptic, RingStack, openSheet, SheetBar, Segmented, LineChart, Legend, Icon, lazyOpen } from '../ui.js';
const openRecap = lazyOpen(() => import('../recap.js'), 'openRecap');
import { CATEGORIES, MOODS } from '../content.js';
import { DAY, pad2, NEW_YEAR, SLEEP, SLEEP_COLORS } from '../shared.js';
import { LungCard } from '../lungs.js';
import { WrappedCard } from '../wrapped-card.js';
import { iconFor } from '../goal-icons.js';
import { QuitIcon } from '../shared.js';
import { closeAllSheets } from '../ui.js';
import { renuOpen } from '../renu-core.js';

/* ============ RENU'S TAKE ============ */
// Two short lines on how the last 30 days went, worked out on the phone from your own numbers (no AI, nothing sent)
const avg = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
export function renuTake(s, now = Date.now()) {
  const D = 864e5;
  const inRange = (t, from, to) => t >= now - from * D && t < now - to * D;
  const lines = [];
  const wNow = (s.fitness?.workouts || []).filter((w) => inRange(w.start, 30, 0)).length;
  const wBefore = (s.fitness?.workouts || []).filter((w) => inRange(w.start, 60, 30)).length;
  if (wNow || wBefore) lines.push({ w: 3, t: wNow > wBefore ? `${wNow} ${wNow === 1 ? 'workout' : 'workouts'} in the last 30 days, up from ${wBefore}. That’s momentum.` : wNow === wBefore ? `${wNow} ${wNow === 1 ? 'workout' : 'workouts'} this month, steady with last month.` : `${wNow} ${wNow === 1 ? 'workout' : 'workouts'} this month, down from ${wBefore}. One session this week gets you back on track.` });
  const beat = (s.cravings || []).filter((c) => c.beaten && inRange(c.t, 30, 0)).length;
  if (beat) lines.push({ w: 4, t: `You rode out ${beat} ${beat === 1 ? 'craving' : 'cravings'} this month. Each one makes the next a little weaker.` });
  const days = (from, to) => Object.entries(s.checkins || {}).filter(([k]) => { const t = new Date(`${k}T12:00:00`).getTime(); return inRange(t, from, to); }).map(([, c]) => c);
  const mNow = avg(days(7, 0).map((c) => c.mood).filter(Boolean));
  const mBefore = avg(days(28, 7).map((c) => c.mood).filter(Boolean));
  if (mNow != null && mBefore != null && Math.abs(mNow - mBefore) >= 0.4) lines.push({ w: 5, t: mNow > mBefore ? 'Your mood’s been brighter this week than the weeks before.' : 'Your mood’s dipped this week. Go easy on yourself, and lean on SOS if cravings spike.' });
  const sNow = avg(days(7, 0).map((c) => c.sleep).filter(Boolean));
  const sBefore = avg(days(28, 7).map((c) => c.sleep).filter(Boolean));
  if (sNow != null && sBefore != null && Math.abs(sNow - sBefore) >= 0.5) lines.push({ w: 2, t: sNow > sBefore ? 'You’re sleeping better than you were.' : 'Sleep’s been rougher lately. It tends to bring cravings with it.' });
  const top = [...(s.quits || [])].sort((a, b) => S.quitElapsed(b, now) - S.quitElapsed(a, now))[0];
  if (top) { const d = Math.floor(S.quitElapsed(top, now) / D); if (d >= 1) lines.push({ w: 1, t: `${d} ${d === 1 ? 'day' : 'days'} ${top.label.toLowerCase()} free and counting.` }); }
  const ci = days(30, 0).length;
  if (!lines.length && ci) lines.push({ w: 0, t: `${ci} check-in${ci === 1 ? '' : 's'} this month. Keep going and I’ll start spotting patterns.` });
  return lines.sort((a, b) => b.w - a.w).slice(0, 2).map((x) => x.t);
}
function RenuTake({ s }) {
  const lines = renuTake(s);
  return html`<div class="card ai-card rt">
    <div class="ai-k">${Icon.sparkle()} Renu’s take · last 30 days</div>
    ${lines.length ? lines.map((t, i) => html`<p class="rt-line" key=${i} style=${`--i:${i}`}>${t}</p>`)
      : html`<p class="rt-line">Check in, log a workout or ride out a craving, and I’ll sum up how you’re doing here.</p>`}
    ${renuOpen() && s.bot?.agreedAt && !s.bot?.blocked && html`<button class="rt-go" onClick=${() => { haptic(8); closeAllSheets(); location.hash = '#bot'; }}>Talk It Through with Renu ${Icon.chevron()}</button>`}
  </div>`;
}

/* ============ PROGRESS ============ */
// Its own tall screen, kept up to date as your data changes
export function openProgress() {
  openSheet((close) => html`<${SheetBar} title="Progress" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body"><${ProgressLive} /></div>`, { tall: true });
}
function ProgressLive() {
  const [s, setS] = useState(S.getState());
  useEffect(() => S.subscribe(setS), []);
  return html`<${Progress} s=${s} />`;
}

function Progress({ s }) {
  const [range, setRange] = useState(30);
  const now = Date.now();
  const goals27 = s.goals.filter((g) => g.period === '2027');
  const byCat = CATEGORIES.map((c) => {
    const gs = goals27.filter((g) => g.category === c.id);
    return gs.length ? { ...c, pct: gs.reduce((a, g) => a + S.goalProgress(g, s).pct, 0) / gs.length, n: gs.length } : null;
  }).filter(Boolean);
  const overall = goals27.length ? goals27.reduce((a, g) => a + S.goalProgress(g, s).pct, 0) / goals27.length : 0;
  const yStart = NEW_YEAR.getTime();
  const dayOfYear = now >= yStart ? Math.min(365, Math.floor((now - yStart) / DAY) + 1) : 0;
  const toNY = Math.ceil((yStart - now) / DAY);
  const allProg = s.goals.map((g) => S.goalProgress(g, s));
  const complete = allProg.filter((p) => p.pct >= 1).length;
  const bestStreak = s.goals.filter((g) => g.type === 'habit').reduce((a, g) => Math.max(a, S.habitStreak(g).value), 0);
  const saved = s.quits.reduce((a, q) => a + S.savedFor(q, S.quitElapsed(q, now)), 0);

  // chart data
  const keys = Array.from({ length: range }, (_, i) => S.dayKey(S.addDays(new Date(), i - range + 1)));
  const moodVals = keys.map((k) => s.checkins[k]?.mood ?? null);
  // One quit: the craving line in Renu's colours too. Several: each keeps its own colour so they can be told apart.
  const cravSeries = s.quits.map((q) => ({ name: q.label, color: s.quits.length === 1 ? 'ai' : q.color, values: keys.map((k) => s.checkins[k]?.[q.id] ?? null) }));
  // Mood this period against the one before, in words
  const moodLine = (() => {
    const vals = moodVals.filter((v) => v != null);
    if (vals.length < 3) return null;
    const a = vals.reduce((x, y) => x + y, 0) / vals.length;
    const prev = Array.from({ length: range }, (_, i) => s.checkins[S.dayKey(S.addDays(new Date(), i - 2 * range + 1))]?.mood).filter((v) => v != null);
    const word = (v) => (MOODS[Math.round(v) - 1]?.l || '').toLowerCase();
    if (prev.length < 3) return `Your mood has averaged ${word(a)} over these ${range} days.`;
    const b = prev.reduce((x, y) => x + y, 0) / prev.length;
    return Math.abs(a - b) < 0.25 ? `Your mood has held steady around ${word(a)}.` : a > b ? `Your mood is up on the ${range} days before, averaging ${word(a)}.` : `Your mood is a little lower than the ${range} days before. Go gently.`;
  })();

  // insight: avg craving, first 7 logged days vs last 7
  const insight = (() => {
    const logged = Object.keys(s.checkins).sort().filter((k) => s.quits.some((q) => s.checkins[k][q.id] != null));
    if (logged.length < 6) return null;
    const avg = (ks) => { const v = ks.flatMap((k) => s.quits.map((q) => s.checkins[k][q.id]).filter((x) => x != null)); return v.reduce((a, b) => a + b, 0) / v.length; };
    const half = Math.min(7, Math.floor(logged.length / 2));
    const a = avg(logged.slice(0, half)), b = avg(logged.slice(-half));
    if (a === 0) return null;
    const ch = Math.round(((b - a) / a) * 100);
    return ch < 0 ? `Cravings are down ${-ch}% compared with your first check-ins.` : ch > 0 ? `Cravings are up ${ch}% on your first check-ins. Tough patches are normal. Keep going.` : 'Cravings are holding steady.';
  })();

  // craving triggers, most common first
  const trigCount = {};
  s.cravings.forEach((c) => (c.triggers || []).forEach((t) => { trigCount[t] = (trigCount[t] || 0) + 1; }));
  const trig = Object.entries(trigCount).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const hours = Array(24).fill(0);
  s.cravings.forEach((c) => { hours[new Date(c.t).getHours()]++; });
  const ph = hours.indexOf(Math.max(...hours));
  const peakHour = `${pad2(ph)}:00–${pad2((ph + 1) % 24)}:00`;

  // monthly consistency in 2027 (days with a check-in or a habit tick)
  const activeDays = new Set([...Object.keys(s.checkins), ...s.goals.flatMap((g) => g.ticks || [])]);
  const months = Array.from({ length: 12 }, (_, m) => {
    const dim = new Date(2027, m + 1, 0).getDate();
    let c = 0; for (let d = 1; d <= dim; d++) if (activeDays.has(`2027-${pad2(m + 1)}-${pad2(d)}`)) c++;
    return { m, pct: c / dim, future: new Date(2027, m, 1) > now };
  });

  return html`<div class="prog-sheet">
    <${RenuTake} s=${s} />
    <${WrappedCard} s=${s} />
    ${s.quits.length > 0 && html`<button class="card rc-card tap" onClick=${openRecap}>
      <span class="row-ic tinted" style="--c:#AEB6C6">${Icon.calendar()}</span>
      <span class="row-main"><span class="row-title">Your week</span><span class="row-sub">Your last 7 days at a glance</span></span>
      <span class="row-chev">${Icon.chevron()}</span>
    </button>`}
    ${goals27.length > 0 && html`<section class="group">
      <h2 class="group-h">2027 at a glance</h2>
      <div class="card glance">
        <div class="glance-top">
          <${RingStack} size=${150} stroke=${14} gap=${3} rings=${byCat.slice(0, 5).map((c) => ({ pct: c.pct, color: c.color }))}>
            <div class="gl-c"><b>${Math.round(overall * 100)}%</b><span>overall</span></div>
          <//>
          <div class="gl-legend">${byCat.map((c) => html`<div class="gl-li"><i style="background:${c.color}"></i><span>${c.label}</span><b>${Math.round(c.pct * 100)}%</b></div>`)}</div>
        </div>
        <div class="year-bar">
          <div class="yb-t"><span>${dayOfYear ? `Day ${dayOfYear} of 365` : `2027 starts in ${toNY} day${toNY === 1 ? '' : 's'}`}</span><span>${Math.round((dayOfYear / 365) * 100)}% of the year</span></div>
          <div class="yb"><i style="width:${(dayOfYear / 365) * 100}%"></i></div>
        </div>
        <div class="months">${months.map((x) => html`<div class="mo ${x.future ? 'future' : ''}" title=${`${Math.round(x.pct * 100)}% of days active`}>
          <div class="mo-bar"><i style="height:${Math.max(x.future ? 0 : 4, x.pct * 100)}%"></i></div><span>${'JFMAMJJASOND'[x.m]}</span></div>`)}</div>
        <p class="tiny muted">Bars show the share of days each month with a check-in or a ticked habit.</p>
      </div>
    </section>`}

    <${StatsCard} items=${[
      ...s.quits.map((q) => ({ k: q.id, q, c: q.color, l: `${q.label} free`, v: Math.floor(S.quitElapsed(q, now) / DAY), u: 'days' })),
      ...(s.quits.length ? [{ k: 'saved', i: 'piggy-bank', c: '#FFC21A', l: 'Saved', v: S.money(saved, 0) }] : []),
      { k: 'workouts', i: 'dumbbell', c: '#30D158', l: 'Workouts', v: (s.fitness?.workouts || []).length },
      { k: 'checkins', i: 'pen-line', c: '#5AC8FA', l: 'Check-ins', v: Object.keys(s.checkins).length },
      { k: 'goals', i: 'target', c: '#FF375F', l: 'Goals done', v: `${complete}/${s.goals.length}` },
      { k: 'streak', i: 'flame', c: '#FF9F0A', l: 'Habit streak', v: bestStreak, u: bestStreak === 1 ? 'day' : 'days' },
      ...(s.quits.length ? [
        { k: 'beaten', i: 'shield-check', c: '#3B9BFF', l: 'Cravings beaten', v: s.cravings.filter((c) => c.beaten).length },
        { k: 'sos', i: 'alarm-clock', c: '#BF5AF2', l: 'Time in SOS', v: Math.round(s.cravings.reduce((a, c) => a + (c.secs || 0), 0) / 60), u: 'min' },
      ] : []),
    ]} />

    <${LungCard} s=${s} />

    <div class="pad-x mt16"><${Segmented} options=${[{ value: 14, label: '2 weeks' }, { value: 30, label: '30 days' }, { value: 90, label: '90 days' }]} value=${range} onChange=${setRange} /></div>

    <section class="group">
      <h2 class="group-h">Mood</h2>
      <div class="card chart-card">
        <${LineChart} keys=${keys} series=${[{ name: 'Mood', color: 'ai', values: moodVals }]} yMin=${1} yMax=${5} yTicks=${[1, 3, 5]}
          yFmt=${(v) => MOODS[Math.round(v) - 1]?.l ?? v} height=${170} />
        ${moodLine && html`<p class="insight">${moodLine}</p>`}
      </div>
    </section>

    ${cravSeries.length > 0 && html`<section class="group">
      <h2 class="group-h">Cravings</h2>
      <div class="card chart-card">
        ${cravSeries.length > 1 && html`<${Legend} series=${cravSeries} />`}
        <${LineChart} keys=${keys} series=${cravSeries} ends=${cravSeries.length < 2} yMin=${0} yMax=${10} yTicks=${[0, 5, 10]} unit="/10" height=${190} />
        ${insight && html`<p class="insight">${insight}</p>`}
      </div>
    </section>`}

    <${CravingPatterns} s=${s} />
  </div>`;
}

/* ============ YOUR NUMBERS ============ */
// Your stats folded into one card: the top three always show, the rest slide open with a tap
// (and stay open while the app is). Items: { k, l (short label), v (value), u (optional unit shown small), c (colour), i (icon) or e (emoji) }
let statsOpen = false;
// Calm grey line icons (the label says what each number is)
const StatIcon = ({ x }) => html`<span class="row-ic tinted st-ic" style="--c:#AEB6C6">${x.q ? html`<${QuitIcon} q=${x.q} />` : iconFor({ icon: x.i })?.s()}</span>`;
const Val = ({ x }) => html`<b>${x.v}${x.u && html`<em>${x.u}</em>`}</b>`;
const Stat = ({ x, i }) => html`<div class="st-item" style=${`--i:${i}`}><${StatIcon} x=${x} /><span class="st-t"><${Val} x=${x} /><small>${x.l}</small></span></div>`;

function StatsCard({ items }) {
  const [open, setOpen] = useState(statsOpen);
  const top = items.slice(0, 3), rest = items.slice(3);
  const toggle = () => { if (!rest.length) return; haptic(); statsOpen = !open; setOpen(!open); };
  return html`<section class="group">
    <div class="card st-card ${open ? 'open' : ''}">
      <button class="st-head" aria-expanded=${open} onClick=${toggle}>
        <span class="st-row"><span class="st-h">Your numbers</span>
          ${rest.length > 0 && html`<span class="st-more">${open ? 'Show less' : `${rest.length} more`}<span class="st-chev">${Icon.chevron()}</span></span>`}</span>
        <span class="st-top">${top.map((x) => html`<span key=${x.k} class="st-big"><${StatIcon} x=${x} /><${Val} x=${x} /><small>${x.l}</small></span>`)}</span>
      </button>
      ${rest.length > 0 && html`<div class="st-fold" aria-hidden=${!open}><div class="st-fold-in">
        <div class="st-grid">${rest.map((x, i) => html`<${Stat} key=${x.k} x=${x} i=${i} />`)}</div>
      </div></div>`}
    </div>
  </section>`;
}

/* ============ CRAVING PATTERNS ============ */
export const BLOCKS = ['12–4am', '4–8am', '8am–12', '12–4pm', '4–8pm', '8pm–12'];

export const WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function CravingPatterns({ s }) {
  // when: SOS cravings and slips, by weekday and time of day
  const times = [
    ...s.cravings.map((c) => new Date(c.t)),
    ...s.quits.flatMap((q) => (q.resets || []).map((r) => S.parseLocal(r.to))),
  ];
  const grid = Array.from({ length: 7 }, () => Array(6).fill(0));
  times.forEach((d) => { grid[(d.getDay() + 6) % 7][Math.floor(d.getHours() / 4)]++; });
  const max = Math.max(1, ...grid.flat());
  let peak = null;
  grid.forEach((row, w) => row.forEach((n, b) => { if (n && (!peak || n > peak.n)) peak = { n, w, b }; }));

  // what: SOS triggers and slip triggers
  const trigCount = {};
  s.cravings.forEach((c) => (c.triggers || []).forEach((t) => { trigCount[t] = (trigCount[t] || 0) + 1; }));
  s.quits.forEach((q) => (q.resets || []).forEach((r) => (r.triggers || []).forEach((t) => { trigCount[t] = (trigCount[t] || 0) + 1; })));
  const trig = Object.entries(trigCount).sort((a, b) => b[1] - a[1]).slice(0, 6);

  // sleep: how many cravings you had (Craving SOS and slips) on days after each kind of night,
  // plus the average check-in craving score when you gave one
  const cravingsOn = {};
  times.forEach((d) => { const k = S.dayKey(d); cravingsOn[k] = (cravingsOn[k] || 0) + 1; });
  const sleepRows = SLEEP.map((l, i) => {
    const days = Object.entries(s.checkins).filter(([, c]) => c.sleep === i + 1);
    const scores = days.flatMap(([, c]) => s.quits.map((q) => c[q.id]).filter((x) => typeof x === 'number'));
    const n = days.reduce((a, [k]) => a + (cravingsOn[k] || 0), 0);
    return { l, i, days: days.length, perDay: days.length ? n / days.length : 0, score: scores.length ? scores.reduce((a, x) => a + x, 0) / scores.length : null };
  }).filter((r) => r.days > 0);
  const hasSleep = sleepRows.length >= 2;
  const topPerDay = Math.max(0, ...sleepRows.map((r) => r.perDay));
  const worst = sleepRows.reduce((w, r) => (r.perDay > (w?.perDay ?? 0) ? r : w), null);
  const sleepInsight = !hasSleep ? null : topPerDay === 0
    ? 'No cravings logged on these days yet. Use Craving SOS when one hits and this fills in.'
    : `You had the most cravings after ${['a bad', 'a poor', 'an OK', 'a good', 'a great'][worst.i]} night. ${worst.i <= 1 ? 'Sleep really does help.' : 'Keep an eye on it.'}`;

  if (times.length < 3 && !trig.length && !hasSleep) return null;
  return html`
    ${times.length >= 3 && html`<section class="group">
      <h2 class="group-h">When cravings hit</h2>
      <div class="card pad heatmap">
        <div class="heat-grid">
          <span></span>${BLOCKS.map((b) => html`<span class="heat-h" key=${b}>${b}</span>`)}
          ${grid.map((row, w) => html`<span class="heat-w" key=${'w' + w}>${WD[w]}</span>${row.map((n, b) => html`<i key=${w + '-' + b} title=${`${WD[w]} ${BLOCKS[b]}: ${n}`}
            style=${`--a:${n ? 0.18 + (n / max) * 0.82 : 0}`} class=${n ? 'on' : ''}>${n || ''}</i>`)}`)}
        </div>
        <p class="tiny muted">${peak ? `Your toughest time is ${WD[peak.w]} ${BLOCKS[peak.b]}. Plan something for then.` : ''} From ${times.length} craving${times.length === 1 ? '' : 's'} and slips you logged.</p>
      </div>
    </section>`}

    ${trig.length > 0 && html`<section class="group">
      <h2 class="group-h">What sets cravings off</h2>
      <div class="card pad bars">
        ${trig.map(([name, n]) => html`<div class="bar-row" key=${name}>
          <span class="bar-l">${name}</span>
          <span class="bar-t"><i style="width:${(n / trig[0][1]) * 100}%"></i></span>
          <b>${n}</b>
        </div>`)}
        <p class="tiny muted">From Craving SOS and any slips you logged.</p>
      </div>
    </section>`}

    ${hasSleep && html`<section class="group">
      <h2 class="group-h">Sleep and cravings</h2>
      <div class="card sl-card">
        ${sleepRows.map((r) => html`<div class="sl-row" key=${r.l} style=${`--c:${SLEEP_COLORS[r.i]}`}>
          <span class="sl-ic">${iconFor({ icon: 'moon' })?.s()}</span>
          <span class="sl-main">
            <span class="sl-top"><span class="sl-l">${r.l} night</span><span class="sl-v"><b>${+r.perDay.toFixed(1)}</b> craving${r.perDay === 1 ? '' : 's'} a day</span></span>
            <span class="sl-bar"><i style=${`width:${topPerDay ? Math.max(3, (r.perDay / topPerDay) * 100) : 3}%`}></i></span>
            <small>${r.days} day${r.days === 1 ? '' : 's'} logged${r.score != null ? ` · check-in craving ${+r.score.toFixed(1)}/10` : ''}</small>
          </span>
        </div>`)}
        <p class="tiny muted sl-note">${sleepInsight}</p>
      </div>
    </section>`}`;
}
