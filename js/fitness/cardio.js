// Runs, walks and rides: record one with GPS (keeps the screen awake, auto-pauses at the lights,
// buzzes at each km or mile), see it on a map with splits, keep personal bests, or add one you forgot.
// The session being recorded lives on this phone only (localStorage) until you finish; then it's saved
// to s.fitness.cardio with a slimmed route, so a whole run syncs in about a kilobyte.
// The maths is in geo.js and the map in map.js.
import { useState, useEffect } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import * as A from '../api.js';
import { html, haptic, Icon, openSheet, SheetBar, Segmented, Group, Field, Toggle, toast, useNow, closeAllSheets } from '../ui.js';
import { confirmSheet } from '../shared.js';
import { KINDS, kindOf, UNIT, unitOf, newTrack, addFix, pauseTrack, resumeTrack, liveSecs, slim, encode, decode, splits, fastest, evenBests, newBests, BEST_DISTS, clock, distText, paceText, paceUnit } from './geo.js';
import { RouteMap } from './map.js';
import { ago, plural } from './parts.js';

const KEEP_ROUTES = 150; // older sessions keep their numbers but drop the map line, to stay inside the sync limit

function useApp() { const [s, setS] = useState(S.getState()); useEffect(() => S.subscribe(setS), []); return s; }

/* ============ recording (one at a time, kept running while you move around the app) ============ */
const liveKey = A.cardioLiveKey;
const load = () => { try { return JSON.parse(localStorage.getItem(liveKey()) || 'null'); } catch { return null; } };
let live = load(); // { kind, start, t (track), split: { n, secs }, banner: { n, secs, at } }
let gps = { state: 'off', acc: null, at: 0 }; // 'searching' | 'good' | 'ok' | 'weak' | 'denied' | 'unsupported'
let watchId = null, wake = null, savedAt = 0;
const subs = new Set();
let wasLive = !!live;
const emit = () => {
  subs.forEach((f) => f({ live, gps }));
  // The app shell shows a Resume bar while something is recording
  if (!!live !== wasLive) { wasLive = !!live; window.dispatchEvent(new Event('novum-cardio')); }
};
function save(force) {
  if (!force && Date.now() - savedAt < 8000) return;
  savedAt = Date.now();
  try { live ? localStorage.setItem(liveKey(), JSON.stringify(live)) : localStorage.removeItem(liveKey()); } catch { /* storage full: keep going in memory */ }
}
export function useLive() {
  const [v, setV] = useState({ live, gps });
  useEffect(() => { subs.add(setV); return () => subs.delete(setV); }, []);
  return v;
}
export const liveCardio = () => live;

// Keep the screen on while recording: phones stop sharing location once the screen locks
async function keepAwake() {
  if (!live || document.visibilityState !== 'visible' || wake) return;
  try { wake = await navigator.wakeLock?.request('screen'); wake?.addEventListener('release', () => { wake = null; }); } catch { wake = null; }
}
function letSleep() { try { wake?.release(); } catch { /* already gone */ } wake = null; }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && live) { keepAwake(); watch(); } });

function onFix(pos) {
  if (!live) return;
  const c = pos.coords;
  gps = { state: c.accuracy <= 15 ? 'good' : c.accuracy <= 35 ? 'ok' : 'weak', acc: Math.round(c.accuracy), at: Date.now() };
  const s = S.getState();
  const r = addFix(live.t, { lat: c.latitude, lng: c.longitude, acc: c.accuracy, at: pos.timestamp || Date.now() }, live.kind, { autoPause: s.fitness.autoPause !== false });
  if (r === 'autopause') haptic([20, 60, 20]);
  if (r === 'resume') haptic(15);
  // A buzz and a note at each km or mile, with that split's time
  const U = unitOf(s);
  const n = Math.floor(live.t.m / U.m);
  if (n > (live.split?.n || 0)) {
    const secs = live.t.secs - (live.split?.secs || 0);
    live.split = { n, secs: live.t.secs };
    live.banner = { n, secs, at: Date.now(), u: U.l };
    haptic([40, 80, 40, 80, 40]);
    save(true);
  } else save(r === 'autopause' || r === 'resume');
  emit();
}
function onErr(e) {
  gps = { ...gps, state: e.code === 1 ? 'denied' : 'weak' };
  emit();
}
function watch() {
  if (watchId != null || !live) return;
  if (!navigator.geolocation) { gps = { state: 'unsupported' }; emit(); return; }
  if (gps.state === 'off') gps = { state: 'searching' };
  watchId = navigator.geolocation.watchPosition(onFix, onErr, { enableHighAccuracy: true, maximumAge: 0, timeout: 30000 });
  keepAwake();
  emit();
}
function unwatch() { if (watchId != null) navigator.geolocation?.clearWatch(watchId); watchId = null; letSleep(); gps = { state: 'off' }; }
// A recording left over from before the app reloaded carries on
if (live) setTimeout(watch, 0);

export function startCardio(kind = 'run') {
  if (live) { openLive(); return; }
  if (!navigator.geolocation) { toast('This phone or browser can’t share its location. You can still add one by hand.'); return; }
  haptic(15);
  live = { kind, start: Date.now(), t: newTrack(Date.now()), split: { n: 0, secs: 0 } };
  gps = { state: 'searching' };
  save(true); watch(); emit();
  openLive();
}
function togglePause() {
  if (!live) return;
  haptic(12);
  if (live.t.paused === 'hand') resumeTrack(live.t, Date.now()); else pauseTrack(live.t, Date.now());
  save(true); emit();
}
function discardLive() { unwatch(); live = null; save(true); emit(); }

// Turn the recording into a saved session
function finishLive() {
  const L = live;
  if (!L) return null;
  if (L.t.paused === 'auto') L.t.pauses[L.t.pauses.length - 1][1] = Date.now();
  const pts = L.t.pts;
  const c = {
    id: S.uid(), kind: L.kind, start: L.start, end: Date.now(), secs: Math.round(L.t.secs), m: Math.round(L.t.m),
    route: pts.length > 1 ? encode(slim(pts, 400)) : '',
    sp: { km: splits(pts, UNIT.km.m, L.t.pauses).full, mi: splits(pts, UNIT.mi.m, L.t.pauses).full },
    best: fastest(pts, L.t.pauses),
  };
  unwatch(); live = null; save(true); emit();
  return saveSession(c);
}
function saveSession(c) {
  S.update((d) => {
    const list = d.fitness.cardio || (d.fitness.cardio = []);
    c.pb = newBests(list, c);
    list.push(c);
    // Only the newest KEEP_ROUTES keep their map line
    const withRoute = list.filter((x) => x.route).sort((a, b) => b.start - a.start);
    withRoute.slice(KEEP_ROUTES).forEach((x) => { x.route = ''; });
  });
  return c.id;
}

/* ============ the recording screen ============ */
export function openLive() { openSheet((close) => html`<${Live} close=${close} />`, { tall: true }); }
const GPS_TEXT = { searching: 'Finding GPS…', good: 'GPS good', ok: 'GPS ok', weak: 'GPS weak', denied: 'Location is blocked', unsupported: 'No GPS on this device', off: 'GPS off' };
function Live({ close }) {
  const { live: L, gps: g } = useLive();
  const s = useApp();
  const now = useNow(1000);
  if (!L) return html`<${SheetBar} title="Cardio" right=${html`<button class="link b" onClick=${close}>Done</button>`} /><div class="sheet-body"><p class="muted center pad">Nothing recording.</p></div>`;
  const K = kindOf(L.kind), U = unitOf(s);
  const secs = liveSecs(L.t, now);
  const splitM = L.t.m - (L.split?.n || 0) * U.m;
  const splitS = secs - (L.split?.secs || 0);
  const banner = L.banner && now - L.banner.at < 7000 ? L.banner : null;
  const paused = L.t.paused;
  const finish = () => {
    if (L.t.m < 50) {
      confirmSheet({ title: 'Too short to save', text: `Less than 50 metres so far. Keep going, or throw this ${K.l.toLowerCase()} away?`, confirm: 'Throw it away', onConfirm: () => { discardLive(); close(); } });
      return;
    }
    confirmSheet({
      title: `Finish ${K.l.toLowerCase()}?`, text: `${distText(L.t.m, U)} ${U.l} in ${clock(secs)}.`, confirm: 'Finish and save', danger: false,
      onConfirm: () => { const id = finishLive(); haptic([20, 50, 20]); closeAllSheets(); setTimeout(() => openSession(id, true), 350); },
    });
  };
  const discard = () => confirmSheet({ title: `Discard ${K.l.toLowerCase()}`, text: 'Stop recording and throw this away? Nothing will be saved.', confirm: 'Discard', onConfirm: () => { discardLive(); close(); toast('Discarded'); } });
  return html`
    <${SheetBar} title=${`${K.e} ${K.l}`} left=${html`<button class="link" onClick=${close}>Hide</button>`}
      right=${html`<span class="cx-gps ${g.state}" role="status"><i></i>${GPS_TEXT[g.state] || ''}</span>`} />
    <div class="sheet-body cx-live" style=${`--kc:${K.c}`}>
      ${g.state === 'denied' && html`<div class="cx-warn">Novum can’t see your location. Allow it for novumdaily.com in your phone’s settings (Settings → Privacy → Location Services), then come back.</div>`}
      <${RouteMap} pts=${L.t.pts} color=${K.c} height=${190} follow className="cx-map" />
      ${banner && html`<div class="cx-banner" key=${banner.at}><b>${banner.n} ${banner.u}</b><span>${clock(banner.secs)}</span></div>`}
      <div class="cx-big ${paused ? 'paused' : ''}"><b>${distText(L.t.m, U)}</b><span>${U.l}</span></div>
      ${paused && html`<div class="cx-paused">${paused === 'auto' ? 'Auto-paused · start moving to carry on' : 'Paused'}</div>`}
      <div class="cx-stats">
        <div><b>${clock(secs)}</b><span>Time</span></div>
        <div><b>${paceText(L.t.m, secs, U, L.kind)}</b><span>${K.pace ? `Avg pace ${paceUnit(U, L.kind)}` : `Avg ${U.speed}`}</span></div>
        <div><b>${paceText(splitM >= 50 ? splitM : 0, splitS, U, L.kind)}</b><span>This split</span></div>
      </div>
      <div class="cx-btns">
        <button class="btn cx-pause block" onClick=${togglePause}>${paused === 'hand' ? html`${Icon.play()} Resume` : html`${Icon.pause()} Pause`}</button>
        <button class="btn btn-primary block" onClick=${finish}>${Icon.check()} Finish</button>
      </div>
      <p class="muted center tiny cx-tip">Keep Novum open with the screen on: phones stop sharing location when the screen locks. “Hide” keeps recording while you use the rest of Novum.</p>
      <button class="link sm danger center-link" onClick=${discard}>Discard</button>
    </div>`;
}

/* ============ the Cardio screen: start, this week, bests, history, settings ============ */
export function openCardio() { openSheet((close) => html`<${Cardio} close=${close} />`, { tall: true }); }

// The bar above the tab bar on every screen while recording
export function CardioBar() {
  const { live: L } = useLive();
  const s = useApp();
  useNow(1000);
  if (!L) return null;
  const K = kindOf(L.kind), U = unitOf(s);
  return html`<button class="fx-bar cx-bar" onClick=${openLive}><span class="fx-live-dot" style=${`background:${K.c}`}></span><span>${K.l} · ${distText(L.t.m, U)} ${U.l} · ${clock(liveSecs(L.t, Date.now()))}</span><b>Open</b></button>`;
}

// Three start buttons (also on the Fitness tab)
export function CardioStart({ s }) {
  const { live: L } = useLive();
  const U = unitOf(s);
  if (L) {
    const K = kindOf(L.kind);
    return html`<button class="card fx-live tap cx-live-card" onClick=${openLive}>
      <span class="fx-live-dot" style=${`background:${K.c}`}></span>
      <span class="row-main"><span class="row-title">${K.l} in progress</span><span class="row-sub">${distText(L.t.m, U)} ${U.l} · ${L.t.paused ? 'paused' : 'recording'}</span></span>
      <span class="btn btn-primary sm">Open</span>
    </button>`;
  }
  return html`<div class="cx-start">${Object.entries(KINDS).map(([k, K]) => html`<button key=${k} class="cx-start-b" style=${`--kc:${K.c}`} onClick=${() => startCardio(k)}>
    <span class="cx-start-e" aria-hidden="true">${K.e}</span><span>${K.l}</span></button>`)}</div>`;
}

export const cardioList = (s) => [...(s.fitness?.cardio || [])].sort((a, b) => b.start - a.start);
export function cardioWeek(s, weekStartMs) {
  const end = weekStartMs + 7 * 864e5;
  return (s.fitness?.cardio || []).filter((c) => c.start >= weekStartMs && c.start < end);
}
// Best time for each distance and the longest session, for one kind
export function bestsFor(s, kind) {
  const list = (s.fitness?.cardio || []).filter((c) => c.kind === kind);
  const out = BEST_DISTS.map((B) => {
    const has = list.filter((c) => c.best?.[B.k]);
    if (!has.length) return null;
    const top = has.reduce((a, c) => (c.best[B.k] < a.best[B.k] ? c : a));
    return { ...B, secs: top.best[B.k], c: top };
  }).filter(Boolean);
  const long = list.length ? list.reduce((a, c) => (c.m > a.m ? c : a)) : null;
  return { list: out, long };
}

function Cardio({ close }) {
  const s = useApp();
  const now = useNow(60000);
  const U = unitOf(s);
  const all = cardioList(s);
  const wk = cardioWeek(s, S.weekStart(new Date(now)).getTime());
  const wkM = wk.reduce((a, c) => a + c.m, 0), wkS = wk.reduce((a, c) => a + c.secs, 0);
  const [kind, setKind] = useState(() => all[0]?.kind || 'run');
  const b = bestsFor(s, kind);
  const kinds = Object.keys(KINDS).filter((k) => all.some((c) => c.kind === k));
  const setF = (patch) => S.update((d) => { Object.assign(d.fitness, patch); });
  return html`
    <${SheetBar} title="Cardio" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <${CardioStart} s=${s} />
      <div class="card fx-week mt12">
        <div class="ci-h"><span>This week</span></div>
        <div class="fx-wstats" style="--n:3">
          <div><b>${distText(wkM, U)}</b><span>${U.l}</span></div>
          <div><b>${wk.length}</b><span>${wk.length === 1 ? 'session' : 'sessions'}</span></div>
          <div><b>${Math.round(wkS / 60)}</b><span>minutes</span></div>
        </div>
      </div>
      ${all.length > 0 && html`<${Group} header="Personal bests">
        ${kinds.length > 1 && html`<div class="pad"><${Segmented} small options=${kinds.map((k) => ({ value: k, label: `${KINDS[k].e} ${KINDS[k].l}` }))} value=${kinds.includes(kind) ? kind : kinds[0]} onChange=${setKind} /></div>`}
        ${b.long && html`<button class="row tap" onClick=${() => openSession(b.long.id)}>
          <span class="row-ic tinted" style="--c:#FFC21A">${Icon.medal()}</span>
          <span class="row-main"><span class="row-title">Longest ${kindOf(kind).l.toLowerCase()}</span><span class="row-sub">${ago(b.long.start, now)}</span></span>
          <span class="row-detail">${distText(b.long.m, U)} ${U.l}</span><span class="row-chev">${Icon.chevron()}</span></button>`}
        ${b.list.map((x) => html`<button class="row tap" key=${x.k} onClick=${() => openSession(x.c.id)}>
          <span class="row-ic tinted" style="--c:#FFC21A">${Icon.clock()}</span>
          <span class="row-main"><span class="row-title">Fastest ${x.l}</span><span class="row-sub">${ago(x.c.start, now)}${x.c.manual ? ' · added by hand' : ''}</span></span>
          <span class="row-detail">${clock(x.secs)}</span><span class="row-chev">${Icon.chevron()}</span></button>`)}
      <//>`}
      <${Group} header="History">
        ${all.length ? all.slice(0, 50).map((c) => html`<${CardioRow} key=${c.id} c=${c} U=${U} now=${now} onClick=${() => openSession(c.id)} />`)
          : html`<div class="row"><span class="row-main"><span class="row-sub">Your runs, walks and rides show up here.</span></span></div>`}
        <button class="row tap" onClick=${openAddCardio}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${Icon.plus()}</span>
          <span class="row-main"><span class="row-title">Add one you forgot</span><span class="row-sub">Time and distance, no map</span></span>
          <span class="row-chev">${Icon.chevron()}</span></button>
      <//>
      <${Group} header="Settings" footer="Auto-pause stops the clock when you stand still, like at traffic lights, and starts it again when you move.">
        <div class="pad"><${Segmented} options=${[{ value: 'km', label: 'Kilometres' }, { value: 'mi', label: 'Miles' }]} value=${s.fitness.units || 'km'} onChange=${(v) => setF({ units: v })} /></div>
        <div class="row"><span class="row-main"><span class="row-title">Auto-pause</span></span>
          <${Toggle} on=${s.fitness.autoPause !== false} label="Auto-pause" onChange=${(v) => setF({ autoPause: v })} /></div>
      <//>
      <p class="muted center tiny">Maps © OpenStreetMap contributors. Your route is saved to your account and never shared.</p>
    </div>`;
}

export function CardioRow({ c, U, now, onClick }) {
  const K = kindOf(c.kind);
  return html`<button class="row tap" onClick=${onClick}>
    <span class="row-ic tinted" style=${`--c:${K.c}`}>${K.e}</span>
    <span class="row-main"><span class="row-title">${K.l} · ${distText(c.m, U)} ${U.l}${c.pb?.length ? ' 🏆' : ''}</span>
      <span class="row-sub">${ago(c.start, now)} · ${clock(c.secs)} · ${paceText(c.m, c.secs, U, c.kind)} ${paceUnit(U, c.kind)}</span></span>
    <span class="row-chev">${Icon.chevron()}</span>
  </button>`;
}

/* ============ one session ============ */
const PB_TEXT = { long: 'Longest yet', ...Object.fromEntries(BEST_DISTS.map((B) => [B.k, `Fastest ${B.l}`])) };
export function openSession(id, fresh = false) { openSheet((close) => html`<${Session} id=${id} fresh=${fresh} close=${close} />`, { tall: true }); }
function Session({ id, fresh, close }) {
  const s = useApp();
  const c = (s.fitness.cardio || []).find((x) => x.id === id);
  if (!c) return html`<${SheetBar} title="Deleted" right=${html`<button class="link b" onClick=${close}>Done</button>`} />`;
  const K = kindOf(c.kind), U = unitOf(s);
  const pts = c.route ? decode(c.route) : [];
  const sp = c.sp?.[s.fitness.units === 'mi' ? 'mi' : 'km'] || [];
  const fast = sp.length ? Math.min(...sp) : 0, slow = sp.length ? Math.max(...sp) : 0;
  const del = () => confirmSheet({
    title: `Delete ${K.l.toLowerCase()}`, text: 'Delete this from your history? Any bests set in it go too.', confirm: 'Delete',
    onConfirm: () => { close(); S.update((d) => { d.fitness.cardio = d.fitness.cardio.filter((x) => x.id !== id); }); toast('Deleted'); },
  });
  return html`
    <${SheetBar} title=${fresh ? `${K.l} saved` : K.l} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body cx-sess" style=${`--kc:${K.c}`}>
      <p class="muted center">${S.fmtDate(new Date(c.start), { weekday: 'long', day: 'numeric', month: 'long' })} · ${new Date(c.start).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}${c.manual ? ' · added by hand' : ''}</p>
      ${pts.length > 1 && html`<${RouteMap} pts=${pts} color=${K.c} height=${240} className="cx-map" />`}
      <div class="cx-big"><b>${distText(c.m, U)}</b><span>${U.l}</span></div>
      <div class="cx-stats">
        <div><b>${clock(c.secs)}</b><span>Moving time</span></div>
        <div><b>${paceText(c.m, c.secs, U, c.kind)}</b><span>${K.pace ? `Avg pace ${paceUnit(U, c.kind)}` : `Avg ${U.speed}`}</span></div>
        ${c.end && !c.manual ? html`<div><b>${clock((c.end - c.start) / 1000)}</b><span>Total time</span></div>` : null}
      </div>
      ${c.pb?.length > 0 && html`<div class="cx-pbs">${c.pb.map((k) => html`<span class="pill cx-pb" key=${k}>🏆 ${PB_TEXT[k] || k}${k !== 'long' && c.best?.[k] ? ` · ${clock(c.best[k])}` : ''}</span>`)}</div>`}
      ${sp.length > 0 && html`<${Group} header=${`Splits per ${U.l === 'km' ? 'km' : 'mile'}`}>
        ${sp.map((x, i) => html`<div class="cx-split ${x === fast && sp.length > 1 ? 'fast' : ''}" key=${i}>
          <span class="cx-split-n">${i + 1}</span>
          <span class="cx-split-bar"><i style=${`width:${slow === fast ? 100 : 55 + 45 * ((slow - x) / (slow - fast))}%`}></i></span>
          <span class="cx-split-t">${K.pace ? clock(x) : `${(3600 / x).toFixed(1)} ${U.speed}`}</span>
        </div>`)}
      <//>`}
      <button class="btn btn-plain danger block mt16" onClick=${del}>Delete</button>
    </div>`;
}

/* ============ add one you forgot ============ */
export function openAddCardio() { openSheet((close) => html`<${AddCardio} close=${close} />`, { tall: true }); }
function AddCardio({ close }) {
  const s = S.getState();
  const U = unitOf(s);
  const [kind, setKind] = useState('run');
  const [when, setWhen] = useState(S.toLocalInput(new Date(Date.now() - 3600e3)));
  const [h, setH] = useState(''); const [m, setM] = useState(''); const [sec, setSec] = useState('');
  const [d, setD] = useState('');
  const secs = (+h || 0) * 3600 + (+m || 0) * 60 + (+sec || 0);
  const metres = (parseFloat(d) || 0) * U.m;
  const at = S.parseLocal(when).getTime();
  const ok = secs > 0 && metres > 0 && at <= Date.now() && !Number.isNaN(at) && metres / secs < kindOf(kind).max * 1.3;
  const save = () => {
    if (!ok) return;
    haptic(15);
    const id = saveSession({ id: S.uid(), kind, start: at, end: at + secs * 1000, secs, m: Math.round(metres), route: '', sp: {}, best: kind === 'ride' ? {} : evenBests(metres, secs), manual: true });
    close();
    setTimeout(() => openSession(id, true), 350);
  };
  const num = (v, set, ph, max) => html`<input type="number" inputmode="numeric" min="0" max=${max} placeholder=${ph} value=${v} onInput=${(e) => set(e.target.value)} />`;
  return html`
    <${SheetBar} title="Add one you forgot" left=${html`<button class="link" onClick=${close}>Cancel</button>`} right=${html`<button class="link b" disabled=${!ok} onClick=${save}>Save</button>`} />
    <div class="sheet-body">
      <div class="pad-b"><${Segmented} options=${Object.entries(KINDS).map(([k, K]) => ({ value: k, label: `${K.e} ${K.l}` }))} value=${kind} onChange=${setKind} /></div>
      <${Group} footer=${secs > 0 && metres > 0 && !ok && at <= Date.now() ? 'That’s faster than seems possible. Check the time and distance.' : 'Added by hand, so there’s no map or splits.'}>
        <${Field} label="Started"><input type="datetime-local" value=${when} max=${S.toLocalInput(new Date())} onInput=${(e) => setWhen(e.target.value)} /><//>
        <${Field} label=${`Distance (${U.l})`}><input type="number" inputmode="decimal" step="0.01" min="0" placeholder="5.00" value=${d} onInput=${(e) => setD(e.target.value)} /><//>
        <div class="field cx-dur"><span class="field-l">Time</span><span class="field-c">${num(h, setH, 'h', 23)}<small>h</small>${num(m, setM, 'min', 59)}<small>m</small>${num(sec, setSec, 's', 59)}<small>s</small></span></div>
      <//>
      <button class="btn btn-primary block" disabled=${!ok} onClick=${save}>${Icon.check()} Save</button>
    </div>`;
}
