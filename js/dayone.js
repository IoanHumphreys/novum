// Day One: one photo a day, seen through your own eyes (your walk, the gym, a sunrise; from your phone or smart
// glasses via your camera roll). Renuvia turns them into a time-lapse: "Your year, seen through your eyes."
// Photos stay on this phone only (IndexedDB), never uploaded and not in backups; each account on the phone has its own.
import { useState, useEffect, useRef } from '../vendor/preact-htm.js';
import * as S from './store.js';
import * as A from './api.js';
import { html, haptic, Icon, openSheet, SheetBar, toast } from './ui.js';
import { confirmSheet } from './shared.js';

// Keep the screen on while a time-lapse is made (it's recorded in real time, and phones pause apps when the screen locks)
let lock = null;
async function keepAwake(on) {
  try {
    if (on && !lock && navigator.wakeLock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener?.('release', () => { lock = null; }); }
    else if (!on && lock) { await lock.release(); lock = null; }
  } catch { lock = null; }
}

/* ---------- storage ---------- */
const DB = 'renuvia-dayone';
let dbp = null;
const db = () => dbp || (dbp = new Promise((ok, no) => {
  const r = indexedDB.open(DB, 1);
  r.onupgradeneeded = () => { r.result.createObjectStore('full', { keyPath: 'key' }); r.result.createObjectStore('thumbs', { keyPath: 'key' }); };
  r.onsuccess = () => ok(r.result);
  r.onerror = () => { dbp = null; no(r.error); };
}));
function run(stores, mode, fn) {
  return db().then((d) => new Promise((ok, no) => {
    const t = d.transaction(stores, mode);
    const out = fn(...[].concat(stores).map((n) => t.objectStore(n)));
    t.oncomplete = () => ok(out && 'result' in out ? out.result : out);
    t.onerror = () => no(t.error);
    t.onabort = () => no(t.error);
  }));
}
const uid = () => A.getSession()?.user?.id || 'local';
const keyOf = (day) => `${uid()}:${day}`;
const range = () => IDBKeyRange.bound(`${uid()}:`, `${uid()}:￿`);

// Changes tell the Home card and open screens to reload
const subs = new Set();
const changed = () => subs.forEach((f) => f());
function useDayOne() {
  const [list, setList] = useState(null);
  useEffect(() => {
    let live = true;
    const load = () => listThumbs().then((l) => live && setList(l)).catch(() => live && setList([]));
    load(); subs.add(load);
    return () => { live = false; subs.delete(load); };
  }, []);
  return list;
}

// Every day with a photo (small versions only): [{ day, thumb (Blob), at }], oldest first
export const listThumbs = () => run('thumbs', 'readonly', (st) => st.getAll(range())).then((l) => (l || []).sort((a, b) => (a.day < b.day ? -1 : 1)));
const getFull = (day) => run('full', 'readonly', (st) => st.get(keyOf(day)));
export const supported = () => typeof indexedDB !== 'undefined';

// A photo resized for keeping (long edge 1600) and a small one for the grid (square 240)
async function shrink(file) {
  const bmp = await createImageBitmap(file);
  const draw = (w, h, sx, sy, sw, sh) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(bmp, sx, sy, sw, sh, 0, 0, w, h); return new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.84)); };
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const full = await draw(Math.round(bmp.width * k), Math.round(bmp.height * k), 0, 0, bmp.width, bmp.height);
  const side = Math.min(bmp.width, bmp.height);
  const thumb = await draw(240, 240, (bmp.width - side) / 2, (bmp.height - side) / 2, side, side);
  bmp.close?.();
  return { full, thumb };
}
export async function savePhoto(day, file) {
  const { full, thumb } = await shrink(file);
  const key = keyOf(day);
  const at = Date.now();
  await run(['full', 'thumbs'], 'readwrite', (f, t) => { f.put({ key, day, blob: full, at }); t.put({ key, day, thumb, at }); });
  changed();
}
export async function removePhoto(day) {
  const key = keyOf(day);
  await run(['full', 'thumbs'], 'readwrite', (f, t) => { f.delete(key); t.delete(key); });
  changed();
}
// Deleting the account (or clearing everything) takes this account's photos off the phone too
export async function clearDayOne() {
  if (!supported()) return;
  try { await run(['full', 'thumbs'], 'readwrite', (f, t) => { f.delete(range()); t.delete(range()); }); changed(); } catch { /* nothing stored */ }
}

/* ---------- small parts ---------- */
const useUrl = (blob) => {
  const [url, setUrl] = useState('');
  useEffect(() => { if (!blob) { setUrl(''); return undefined; } const u = URL.createObjectURL(blob); setUrl(u); return () => URL.revokeObjectURL(u); }, [blob]);
  return url;
};
const Thumb = ({ blob, cls = '' }) => { const u = useUrl(blob); return u ? html`<img class=${cls} src=${u} alt="" />` : html`<span class=${cls}></span>`; };
const fmtDay = (day, opts = { weekday: 'long', day: 'numeric', month: 'long' }) => S.fmtDate(day, opts);
const today = () => S.dayKey();

// A hidden picker: on iPhone it offers Take Photo or Photo Library (where photos from glasses arrive)
function usePicker(onFile) {
  const ref = useRef(null);
  const input = html`<input ref=${ref} type="file" accept="image/*" hidden onChange=${(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) onFile(f); }} />`;
  return [input, () => ref.current?.click()];
}
async function addFor(day, file) {
  try { await savePhoto(day, file); haptic(15); toast(day === today() ? 'Today’s photo saved' : `Saved for ${fmtDay(day, { day: 'numeric', month: 'short' })}`); }
  catch { toast('Couldn’t save that photo. Try another one'); }
}

/* ---------- Home card ---------- */
export function DayOneCard() {
  const list = useDayOne();
  if (!supported()) return null;
  const t = list?.find((x) => x.day === today());
  const n = list?.length || 0;
  return html`<button class="card dayone-card tap" onClick=${openDayOne}>
    ${t ? html`<${Thumb} blob=${t.thumb} cls="d1-ic" />` : html`<span class="row-ic tinted d1-ic" style="--c:#AEB6C6">${Icon.camera()}</span>`}
    <span class="cc-main"><b>Day One</b>
      <span>${t ? `Today’s photo saved · ${n} ${n === 1 ? 'day' : 'days'} so far` : 'Add today’s photo, seen through your eyes'}</span></span>
    <span class="row-chev">${Icon.chevron()}</span>
  </button>`;
}

/* ---------- the Day One screen ---------- */
export function openDayOne() { haptic(8); openSheet((close) => html`<${DayOne} close=${close} />`, { tall: true }); }
function DayOne({ close }) {
  const list = useDayOne();
  // (the picker opens straight from the tap: iPhones only allow that inside the tap itself)
  const target = useRef(today());
  const [picker, pick] = usePicker((f) => addFor(target.current, f));
  const byDay = Object.fromEntries((list || []).map((x) => [x.day, x]));
  const t = byDay[today()];
  const year = new Date().getFullYear();
  const yearCount = (list || []).filter((x) => x.day.startsWith(String(year))).length;
  const addTo = (day) => { target.current = day; pick(); };
  // Months of this year with any photos, plus this month, newest first
  const thisMonth = new Date().getMonth();
  const months = [...new Set([thisMonth, ...(list || []).filter((x) => x.day.startsWith(String(year))).map((x) => +x.day.slice(5, 7) - 1)])].sort((a, b) => b - a);
  return html`
    <${SheetBar} title="Day One" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body d1">
      ${picker}
      <p class="d1-lede">Your year, seen through your eyes.</p>
      <p class="d1-sub">One photo a day: your walk, the gym, a sunrise. Photos from smart glasses work too, once they’re in your camera roll.</p>
      ${t ? html`<div class="d1-today"><${Thumb} blob=${t.thumb} cls="d1-today-img" />
          <div><b>Today</b><span>${fmtDay(today())}</span>
            <div class="d1-today-btns"><button class="link sm b" onClick=${() => addTo(today())}>Replace</button><button class="link sm" onClick=${() => openPhoto(today())}>View</button></div></div></div>`
        : html`<button class="btn btn-primary block big" onClick=${() => addTo(today())}>${Icon.camera()} Add Today’s Photo</button>`}
      <button class="btn btn-tinted block" disabled=${yearCount < 3} onClick=${() => openTimelapse(year)}>Make Time-Lapse</button>
      ${yearCount < 3 && html`<p class="d1-note">Add photos on ${3 - yearCount} more ${3 - yearCount === 1 ? 'day' : 'days'} to make your first time-lapse.</p>`}
      ${months.map((m) => html`<${Month} key=${m} year=${year} month=${m} byDay=${byDay} onAdd=${addTo} />`)}
      <p class="d1-foot">Photos stay on this phone only. They aren’t uploaded to Renuvia or included in backups, and removing Renuvia from your phone removes them.</p>
    </div>`;
}
function Month({ year, month, byDay, onAdd }) {
  const first = new Date(year, month, 1);
  const days = new Date(year, month + 1, 0).getDate();
  const lead = (first.getDay() + 6) % 7; // Monday first
  const todayKey = today();
  return html`<section class="d1-month">
    <h3>${first.toLocaleDateString('en-GB', { month: 'long' })}</h3>
    <div class="d1-grid">
      ${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => html`<span class="d1-wd" key=${`w${i}`}>${d}</span>`)}
      ${[...Array(lead)].map((_, i) => html`<span key=${`l${i}`}></span>`)}
      ${[...Array(days)].map((_, i) => {
        const day = S.dayKey(new Date(year, month, i + 1));
        const x = byDay[day];
        const future = day > todayKey;
        return x ? html`<button class="d1-day has" key=${day} aria-label=${fmtDay(day)} onClick=${() => openPhoto(day)}><${Thumb} blob=${x.thumb} /></button>`
          : html`<button class="d1-day ${day === todayKey ? 'today' : ''}" key=${day} disabled=${future} aria-label=${`Add a photo for ${fmtDay(day)}`} onClick=${() => onAdd(day)}>${i + 1}</button>`;
      })}
    </div>
  </section>`;
}

/* ---------- one photo ---------- */
function openPhoto(day) { openSheet((close) => html`<${Photo} day=${day} close=${close} />`, { tall: true }); }
function Photo({ day, close }) {
  const [rec, setRec] = useState(null);
  useEffect(() => { getFull(day).then(setRec).catch(() => {}); }, [day]);
  const url = useUrl(rec?.blob);
  const del = () => confirmSheet({ title: 'Remove this photo?', text: `The photo for ${fmtDay(day)} will be removed from this phone.`, confirm: 'Remove Photo',
    onConfirm: async () => { await removePhoto(day); close(); toast('Photo removed'); } });
  return html`
    <${SheetBar} title=${fmtDay(day, { day: 'numeric', month: 'long' })} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body d1-photo">
      ${url ? html`<img src=${url} alt=${`Your photo for ${fmtDay(day)}`} />` : html`<div class="d1-photo-wait"></div>`}
      <button class="btn btn-plain danger block" onClick=${del}>Remove Photo</button>
    </div>`;
}

/* ---------- the time-lapse ---------- */
// Drawn on a 1080 × 1920 canvas (phone screen shape, right for stories) and recorded as a video on the phone
const W = 1080;
const H = 1920;
export function openTimelapse(year) { openSheet((close) => html`<${Timelapse} year=${year} close=${close} />`, { tall: true }); }
const videoType = () => (typeof MediaRecorder === 'undefined' ? '' : ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find((t) => MediaRecorder.isTypeSupported?.(t)) || '');
const canRecord = () => !!videoType() && !!HTMLCanvasElement.prototype.captureStream;
// Seconds per photo: about 25 seconds of photos whatever the number, never a blur and never a slideshow
export const perPhoto = (n) => Math.min(0.6, Math.max(0.15, 25 / Math.max(1, n)));

function statsFor(s, year) {
  const from = new Date(year, 0, 1).getTime();
  const quit = [...(s.quits || [])].sort((a, b) => S.quitElapsed(b) - S.quitElapsed(a))[0];
  return {
    days: quit ? Math.floor(S.quitElapsed(quit) / 864e5) : null,
    label: quit ? `days ${quit.label.toLowerCase()} free` : '',
    workouts: (s.fitness?.workouts || []).filter((w) => w.start >= from).length,
    beaten: (s.cravings || []).filter((c) => c.beaten && c.t >= from).length,
  };
}

function Timelapse({ year, close }) {
  const [phase, setPhase] = useState('ready'); // ready → making → done | failed
  const [pct, setPct] = useState(0);
  const [video, setVideo] = useState(null); // { blob, url, type }
  const canvas = useRef(null);
  const stop = useRef(false);
  const list = useDayOne();
  const photos = (list || []).filter((x) => x.day.startsWith(String(year)));
  const secs = Math.round(2.2 + photos.length * perPhoto(photos.length) + 3);
  useEffect(() => () => { stop.current = true; keepAwake(false); if (video?.url) URL.revokeObjectURL(video.url); }, []);
  const make = async () => {
    haptic(12); setPhase('making'); setPct(0); stop.current = false; keepAwake(true);
    try {
      const out = await render(canvas.current, photos.map((p) => p.day), statsFor(S.getState(), year), year, setPct, () => stop.current);
      if (!out) return;
      setVideo({ ...out, url: URL.createObjectURL(out.blob) }); setPhase('done'); haptic([20, 40, 30]);
    } catch (e) { console.warn(e); setPhase('failed'); } finally { keepAwake(false); }
  };
  const fileName = () => `renuvia-day-one-${year}.${video.type.includes('mp4') ? 'mp4' : 'webm'}`;
  const share = async () => {
    haptic(8);
    const file = new File([video.blob], fileName(), { type: video.type.split(';')[0] });
    if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], title: 'My year, seen through my eyes' }); } catch { /* cancelled */ } return; }
    const a = Object.assign(document.createElement('a'), { href: video.url, download: fileName() }); a.click();
  };
  return html`
    <${SheetBar} title="Time-lapse" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body d1-tl">
      <div class="d1-tl-stage"><canvas ref=${canvas} width=${W} height=${H} class=${phase === 'done' ? 'hidden' : ''}></canvas>
        ${phase === 'done' && html`<video src=${video.url} controls playsinline autoplay muted loop></video>`}</div>
      ${phase === 'ready' && html`
        <p class="d1-tl-t">${photos.length} days in ${year} · about ${secs} seconds</p>
        ${canRecord() ? html`<button class="btn btn-primary block big" onClick=${make}>Make My Time-Lapse</button>
          <p class="d1-note">Keep Renuvia open while it’s made. It takes about as long as the video.</p>`
        : html`<p class="d1-note">This browser can’t make videos. Try it in Safari on your iPhone.</p>`}`}
      ${phase === 'making' && html`<div class="d1-prog"><i style=${`width:${Math.round(pct * 100)}%`}></i></div><p class="d1-note">Making your time-lapse… ${Math.round(pct * 100)}%</p>`}
      ${phase === 'done' && html`<button class="btn btn-primary block big" onClick=${share}>${Icon.share()} Share or Save</button>`}
      ${phase === 'failed' && html`<p class="d1-note">Something went wrong making the video. Try again.</p><button class="btn btn-tinted block" onClick=${make}>Try Again</button>`}
    </div>`;
}

// Draws the whole time-lapse in real time while recording the canvas. Photos are decoded a few ahead so it never stalls.
async function render(cv, days, st, year, onPct, cancelled) {
  const g = cv.getContext('2d');
  const per = perPhoto(days.length);
  const INTRO = 2.2;
  const OUTRO = 3;
  const total = INTRO + days.length * per + OUTRO;
  const type = videoType();
  const stream = cv.captureStream(30);
  const rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 8e6 });
  const chunks = [];
  rec.ondataavailable = (e) => { if (e.data?.size) chunks.push(e.data); };
  const stopped = new Promise((ok) => { rec.onstop = ok; });
  // decode ahead
  const bmps = new Map();
  const want = async (i) => { if (i < 0 || i >= days.length || bmps.has(i)) return; bmps.set(i, null); const r = await getFull(days[i]); if (r?.blob) bmps.set(i, await createImageBitmap(r.blob)); };
  for (let i = 0; i < 6; i++) await want(i);

  const bg = () => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0d1a33'); gr.addColorStop(1, '#04060b'); g.fillStyle = gr; g.fillRect(0, 0, W, H); };
  const text = (t, y, size, weight = 700, color = '#fff', spacing = 0) => {
    g.fillStyle = color; g.font = `${weight} ${size}px -apple-system, "SF Pro Display", "Segoe UI", Roboto, sans-serif`; g.textAlign = 'center';
    if ('letterSpacing' in g) g.letterSpacing = `${spacing}px`;
    g.fillText(t, W / 2, y);
    if ('letterSpacing' in g) g.letterSpacing = '0px';
  };
  const mark = (y, alpha = 1) => { g.globalAlpha = alpha; text('RENUVIA', y, 40, 700, 'rgba(255,255,255,0.9)', 14); g.globalAlpha = 1; };
  const cover = (b, zoom) => {
    const k = Math.max(W / b.width, H / b.height) * zoom;
    const w = b.width * k; const h = b.height * k;
    g.drawImage(b, (W - w) / 2, (H - h) / 2, w, h);
  };
  const label = (i) => {
    const shade = g.createLinearGradient(0, H - 420, 0, H); shade.addColorStop(0, 'rgba(0,0,0,0)'); shade.addColorStop(1, 'rgba(0,0,0,0.55)');
    g.fillStyle = shade; g.fillRect(0, H - 420, W, 420);
    g.textAlign = 'left'; g.fillStyle = '#fff';
    g.font = '700 64px -apple-system, "SF Pro Display", "Segoe UI", Roboto, sans-serif';
    g.fillText(new Date(`${days[i]}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }), 80, H - 150);
    g.font = '500 40px -apple-system, "SF Pro Display", "Segoe UI", Roboto, sans-serif'; g.fillStyle = 'rgba(255,255,255,0.75)';
    g.fillText(`Day ${i + 1}`, 80, H - 92);
  };
  const frame = (tm) => {
    if (tm < INTRO) {
      bg();
      const a = Math.min(1, tm / 0.6);
      g.globalAlpha = a;
      text('Your year,', H / 2 - 40, 104);
      text('seen through your eyes.', H / 2 + 80, 72, 600, 'rgba(255,255,255,0.85)');
      g.globalAlpha = 1;
      mark(H - 160, a); text(String(year), 200, 44, 600, 'rgba(255,255,255,0.6)');
      return;
    }
    const pt = tm - INTRO;
    const i = Math.floor(pt / per);
    if (i < days.length) {
      const b = bmps.get(i);
      const into = (pt - i * per) / per;
      if (b) { bg(); cover(b, 1.04 - 0.04 * into); } // a slow push in on each photo
      label(i);
      mark(200, 0.85);
      return;
    }
    // the end card
    const et = tm - INTRO - days.length * per;
    bg();
    g.globalAlpha = Math.min(1, et / 0.5);
    text(`${days.length} ${days.length === 1 ? 'day' : 'days'}`, H / 2 - 260, 120);
    text('seen through your eyes', H / 2 - 170, 52, 600, 'rgba(255,255,255,0.8)');
    let y = H / 2;
    if (st.days != null) { text(String(st.days), y, 96); text(st.label, y + 62, 44, 500, 'rgba(255,255,255,0.7)'); y += 200; }
    if (st.workouts) { text(String(st.workouts), y, 96); text(st.workouts === 1 ? 'workout' : 'workouts', y + 62, 44, 500, 'rgba(255,255,255,0.7)'); y += 200; }
    mark(H - 200); text('Turn intentions into transformation.', H - 130, 36, 500, 'rgba(255,255,255,0.6)');
    g.globalAlpha = 1;
  };
  frame(0);
  rec.start(500);
  const t0 = performance.now();
  await new Promise((done) => {
    const step = () => {
      if (cancelled()) { done(); return; }
      const tm = (performance.now() - t0) / 1000;
      if (tm >= total) { done(); return; }
      const i = Math.floor((tm - INTRO) / per);
      for (let k = Math.max(0, i); k < i + 6; k++) want(k);
      for (const [k, b] of bmps) if (k < i - 1 && b) { b.close?.(); bmps.delete(k); }
      frame(tm);
      onPct(tm / total);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  rec.stop();
  await stopped;
  stream.getTracks().forEach((t) => t.stop());
  bmps.forEach((b) => b?.close?.());
  if (cancelled()) return null;
  onPct(1);
  return { blob: new Blob(chunks, { type }), type };
}
