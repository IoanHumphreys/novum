// Shared UI: rings, bottom sheets, charts, controls, icons, haptics.
import { html, useState, useEffect, useRef, useLayoutEffect } from '../vendor/preact-htm.js';
import { uid, fmtDate } from './store.js';

export { html };

/* ---------- haptics ---------- */
// Android: Vibration API. iOS 18+: toggling a hidden <input switch> fires a system haptic.
let hapticLabel;
// Capital at the start of each word ("mary-jane o'neil" → "Mary-Jane O'neil"); never lowercases anything
export const capName = (v) => v.replace(/(^|[\s-])(\p{Ll})/gu, (_, a, b) => a + b.toUpperCase());

export function haptic(ms = 8) {
  try {
    if (navigator.vibrate) { navigator.vibrate(ms); return; }
    if (!hapticLabel) {
      const input = document.createElement('input');
      input.type = 'checkbox'; input.setAttribute('switch', ''); input.id = '__haptic'; input.style.display = 'none';
      hapticLabel = document.createElement('label'); hapticLabel.htmlFor = '__haptic'; hapticLabel.style.display = 'none';
      document.body.append(input, hapticLabel);
    }
    hapticLabel.click();
  } catch { /* no haptics available */ }
}

/* ---------- hooks ---------- */
export function useNow(interval = 1000) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), interval); return () => clearInterval(id); }, [interval]);
  return now;
}
function useWidth(ref, fallback = 320) {
  const [w, setW] = useState(fallback);
  useLayoutEffect(() => {
    if (!ref.current) return;
    setW(ref.current.clientWidth || fallback);
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return w;
}

/* ---------- icons (SF Symbols-ish, 24px stroke) ---------- */
const I = (d, extra = '') => html`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ...${extra ? { style: extra } : {}}>${d}</svg>`;
export const Icon = {
  gear: () => I(html`<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>`),
  home: () => I(html`<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>`),
  checkin: () => I(html`<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>`),
  goals: () => I(html`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>`),
  progress: () => I(html`<path d="M5 20V12M12 20V5M19 20v-9"/>`),
  profile: () => I(html`<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>`),
  plus: () => I(html`<path d="M12 5v14M5 12h14"/>`),
  chevron: () => I(html`<path d="m9 5 7 7-7 7"/>`),
  left: () => I(html`<path d="m15 5-7 7 7 7"/>`),
  check: () => I(html`<path d="m5 12.5 4.5 4.5L19 7.5"/>`),
  checks: () => I(html`<path d="m2.5 12.5 4.5 4.5L16.5 7.5"/><path d="m11.5 16 1 1L21.5 7.5"/>`),
  trash: () => I(html`<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>`),
  share: () => I(html`<path d="M12 3v12M7 8l5-5 5 5M5 13v7h14v-7"/>`),
  download: () => I(html`<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>`),
  heart: () => I(html`<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>`),
  sparkle: () => I(html`<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>`),
  clock: () => I(html`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`),
  pound: () => I(html`<path d="M16 6.5A3.5 3.5 0 0 0 9 7v10M6 12h7M6 19h11"/>`),
  eye: () => I(html`<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>`),
  lock: () => I(html`<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>`),
  // settings rows
  mail: () => I(html`<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>`),
  calendar: () => I(html`<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2"/>`),
  gift: () => I(html`<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8S10.5 3.5 8 4.5 9 8 12 8zM12 8s1.5-4.5 4-3.5S15 8 12 8z"/>`),
  pulse: () => I(html`<path d="M3 12h4l2.5-6 5 12 2.5-6h4"/>`),
  scale: () => I(html`<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M7.5 11a4.5 4.5 0 0 1 9 0z"/><path d="m12 11 1.6-2.4"/>`),
  dumbbell: () => I(html`<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>`),
  person: () => I(html`<circle cx="12" cy="4.8" r="2.3"/><path d="M6.5 9.5 12 8.5l5.5 1M12 8.5v6.5M12 15l-3 6M12 15l3 6"/>`),
  ruler: () => I(html`<path d="M15.5 3.5 20.5 8.5 8.5 20.5 3.5 15.5z"/><path d="m7 12 2 2M10 9l2 2M13 6l2 2"/>`),
  droplet: () => I(html`<path d="M12 3.5s6 6.3 6 10.5a6 6 0 0 1-12 0c0-4.2 6-10.5 6-10.5z"/>`),
  userPlus: () => I(html`<circle cx="10" cy="8" r="3.8"/><path d="M3 20.5c1-3.7 3.8-5.8 7-5.8 1.4 0 2.7.4 3.8 1.1M18.5 13v6M15.5 16h6"/>`),
  lifebuoy: () => I(html`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.8"/><path d="m5.6 5.6 3.7 3.7M14.7 14.7l3.7 3.7M18.4 5.6l-3.7 3.7M9.3 14.7l-3.7 3.7"/>`),
  users: () => I(html`<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5.5 6.5-5.5s5.5 2 6.5 5.5"/><path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4M17.5 14.8c2 .8 3.3 2.6 4 5.2"/>`),
  search: () => I(html`<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>`),
  bell: () => I(html`<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>`),
  shield: () => I(html`<path d="M12 3 19.5 6v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>`),
  compass: () => I(html`<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>`),
  sliders: () => I(html`<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>`),
  doc: () => I(html`<path d="M6 3.5h8l4 4V20a.5.5 0 0 1-.5.5h-11A.5.5 0 0 1 6 20z"/><path d="M14 3.5V8h4M9 12h6M9 15.5h6"/>`),
  star: () => I(html`<path d="m12 3.5 2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9l-5.3 2.7 1-5.8-4.2-4.1 5.9-.9z"/>`),
  headphones: () => I(html`<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4.5" height="6.5" rx="2"/><rect x="16" y="14" width="4.5" height="6.5" rx="2"/>`),
  mic: () => I(html`<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>`),
  camera: () => I(html`<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.7l1.3-2h5l1.3 2h1.7A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z"/><circle cx="12" cy="12.5" r="3.5"/>`),
  undo: () => I(html`<path d="M4 4v5h5"/><path d="M4.5 9A8 8 0 1 1 6 17.5"/>`),
  key: () => I(html`<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16.5 6.5l2.5 2.5M14 9l2 2"/>`),
  phone: () => I(html`<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>`),
  laptop: () => I(html`<rect x="4.5" y="5" width="15" height="10.5" rx="1.5"/><path d="M2.5 19h19"/>`),
  logout: () => I(html`<path d="M14 4H6.5A1.5 1.5 0 0 0 5 5.5v13A1.5 1.5 0 0 0 6.5 20H14M10 12h10.5M17 8.5l3.5 3.5-3.5 3.5"/>`),
  cloud: () => I(html`<path d="M7 18.5a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.4 1.6A3.8 3.8 0 0 1 17.5 18.5z"/>`),
  refresh: () => I(html`<path d="M20 5v5h-5M4 19v-5h5"/><path d="M5.5 9.5A7 7 0 0 1 19 9M18.5 14.5A7 7 0 0 1 5 15"/>`),
  alert: () => I(html`<path d="M12 4 21 19.5H3z"/><path d="M12 10v4M12 17h.01"/>`),
  wifiOff: () => I(html`<path d="M3 3l18 18M8.5 16a5 5 0 0 1 7 0M5 12.5a10 10 0 0 1 4-2.3M19 12.5a10 10 0 0 0-3-2M2 9a14 14 0 0 1 4.5-2.7M22 9a14 14 0 0 0-10-3.8M12 19.5h.01"/>`),
  medal: () => I(html`<circle cx="12" cy="15" r="5.5"/><path d="M8.5 10.5 6 3h4l2 5 2-5h4l-2.5 7.5"/>`),
  pencil: () => I(html`<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>`),
};

/* Public / Private label with a line icon */
export const Vis = ({ pub }) => html`<span class="vis">${pub ? Icon.eye() : Icon.lock()}${pub ? 'Public' : 'Private'}</span>`;

/* ---------- progress rings ---------- */
// live: a small glowing tip on the moving end of the ring that gently breathes (streak rings on Home)
export function Ring({ pct = 0, size = 64, stroke = 8, color = '#3B9BFF', children, className = '', live = false }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const [p, setP] = useState(0);
  useEffect(() => { const id = requestAnimationFrame(() => setP(pct)); return () => cancelAnimationFrame(id); }, [pct]);
  const v = Math.max(0, Math.min(1, p));
  const a = v * 2 * Math.PI - Math.PI / 2;
  return html`<div class="ring ${live ? 'ring-live' : ''} ${className}" style="width:${size}px;height:${size}px;--rc:${color}">
    <svg width=${size} height=${size} viewBox="0 0 ${size} ${size}" aria-hidden="true">
      <circle cx=${size / 2} cy=${size / 2} r=${r} fill="none" stroke=${color} stroke-opacity="0.2" stroke-width=${stroke} />
      <circle class="ring-fg" cx=${size / 2} cy=${size / 2} r=${r} fill="none" stroke=${color} stroke-width=${stroke}
        stroke-linecap="round" stroke-dasharray=${c} stroke-dashoffset=${c * (1 - v)}
        transform="rotate(-90 ${size / 2} ${size / 2})" style=${v < 0.002 ? 'opacity:0' : ''} />
      ${live && v > 0.002 && v < 0.999 && html`<circle class="ring-tip" cx=${size / 2 + r * Math.cos(a)} cy=${size / 2 + r * Math.sin(a)} r=${stroke / 2} fill="#fff" />`}
    </svg>
    ${children != null && html`<div class="ring-c">${children}</div>`}
  </div>`;
}
// Concentric Activity-style rings, outermost first
export function RingStack({ rings, size = 160, stroke = 16, gap = 3, children }) {
  return html`<div class="ring-stack" style="width:${size}px;height:${size}px">
    ${rings.map((r, i) => {
      const s = size - i * 2 * (stroke + gap);
      return s > stroke * 2 ? html`<div class="ring-abs" style="inset:${i * (stroke + gap)}px"><${Ring} pct=${r.pct} size=${s} stroke=${stroke} color=${r.color} /></div>` : null;
    })}
    ${children != null && html`<div class="ring-c">${children}</div>`}
  </div>`;
}

/* ---------- bottom sheets ---------- */
let sheets = [];
const sheetSubs = new Set();
const emitSheets = () => sheetSubs.forEach((f) => f());
export function openSheet(render, opts = {}) {
  const id = uid();
  sheets = [...sheets, { id, render, opts, closing: false }];
  emitSheets(); haptic(6);
  return () => closeSheet(id);
}
export function closeAllSheets() { sheets.forEach((s) => closeSheet(s.id)); }
export function closeSheet(id) {
  sheets = sheets.map((s) => (s.id === id ? { ...s, closing: true } : s));
  emitSheets();
  setTimeout(() => { sheets = sheets.filter((s) => s.id !== id); emitSheets(); }, 420);
}
export function SheetHost() {
  const [, force] = useState(0);
  useEffect(() => { const f = () => force((x) => x + 1); sheetSubs.add(f); return () => sheetSubs.delete(f); }, []);
  useEffect(() => { document.documentElement.classList.toggle('sheet-open', sheets.some((s) => !s.closing)); });
  return sheets.map((s, i) => html`<${Sheet} key=${s.id} sheet=${s} stacked=${i < sheets.length - 1 && !sheets[sheets.length - 1].closing} />`);
}
function Sheet({ sheet, stacked }) {
  const [open, setOpen] = useState(false);
  const [dy, setDy] = useState(0);
  const drag = useRef(null);
  useEffect(() => {
    // Two frames so the closed position paints first; timer fallback in case rAF is throttled.
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
    const t = setTimeout(() => setOpen(true), 60);
    return () => { cancelAnimationFrame(id); clearTimeout(t); };
  }, []);
  const close = () => closeSheet(sheet.id);
  const shown = open && !sheet.closing;

  const onStart = (e) => {
    const t = e.target;
    if (!t.closest('.sheet-drag') || t.closest('button,input,select,textarea,a')) return;
    drag.current = { y: e.touches[0].clientY, t: performance.now(), last: 0 };
  };
  const onMove = (e) => {
    if (!drag.current) return;
    const d = Math.max(0, e.touches[0].clientY - drag.current.y);
    drag.current.last = d; setDy(d);
  };
  const onEnd = () => {
    if (!drag.current) return;
    const { last, t } = drag.current;
    const v = last / Math.max(1, performance.now() - t);
    drag.current = null;
    if (last > 120 || v > 0.7) close();
    setDy(0);
  };
  const style = shown ? `transform: translate3d(0, ${dy}px, 0)` : 'transform: translate3d(0, 100%, 0)';
  return html`<div class="sheet-layer ${shown ? 'open' : ''} ${stacked ? 'stacked' : ''}" role="dialog" aria-modal="true">
    <div class="sheet-backdrop" onClick=${close}></div>
    <div class="sheet ${drag.current ? 'dragging' : ''} ${sheet.opts.tall ? 'tall' : ''}" style=${style}
      onTouchStart=${onStart} onTouchMove=${onMove} onTouchEnd=${onEnd} onTouchCancel=${onEnd}>
      <div class="sheet-drag grabber-zone"><div class="grabber"></div></div>
      ${sheet.render(close)}
    </div>
  </div>`;
}
export function SheetBar({ title, left, right }) {
  return html`<div class="sheet-bar sheet-drag">
    <div class="sb-side">${left}</div>
    <div class="sb-title">${title}</div>
    <div class="sb-side sb-right">${right}</div>
  </div>`;
}

/* ---------- page with iOS large title ---------- */
// Pull down at the top of a page to refresh (Home and Profile)
function usePullToRefresh(onRefresh) {
  const [pull, setPull] = useState(0);
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState(false);
  const st = useRef({ y0: null, d: 0, busy: false, raf: 0 });
  const fn = useRef(onRefresh);
  fn.current = onRefresh;
  const on = !!onRefresh;
  useEffect(() => {
    if (!on) return undefined;
    const start = (e) => {
      if (window.scrollY > 0 || st.current.busy || document.documentElement.classList.contains('sheet-open')) return;
      st.current.y0 = e.touches[0].clientY; st.current.d = 0;
    };
    const move = (e) => {
      if (st.current.y0 == null) return;
      const d = Math.max(0, e.touches[0].clientY - st.current.y0);
      if (window.scrollY > 0 && d === 0) { st.current.y0 = null; return; }
      const damped = Math.round(Math.min(96, d * 0.45));
      if (damped >= 64 && st.current.d < 64) haptic(8);
      st.current.d = damped;
      // One update per frame, with no height animation while the finger is down (it used to lag and shake)
      if (!st.current.raf) st.current.raf = requestAnimationFrame(() => { st.current.raf = 0; setDrag(st.current.y0 != null && st.current.d > 0); setPull(st.current.d); });
    };
    const end = async () => {
      if (st.current.y0 == null) return;
      const d = st.current.d; st.current.y0 = null;
      cancelAnimationFrame(st.current.raf); st.current.raf = 0; setDrag(false);
      if (d < 64) { setPull(0); return; }
      st.current.busy = true; setBusy(true); setPull(56);
      const t0 = Date.now();
      try { await fn.current(); } catch { /* offline: nothing to do */ }
      await new Promise((r) => setTimeout(r, Math.max(0, 600 - (Date.now() - t0))));
      st.current.busy = false; setBusy(false); setPull(0); haptic(6);
    };
    addEventListener('touchstart', start, { passive: true });
    addEventListener('touchmove', move, { passive: true });
    addEventListener('touchend', end);
    addEventListener('touchcancel', end);
    return () => { removeEventListener('touchstart', start); removeEventListener('touchmove', move); removeEventListener('touchend', end); removeEventListener('touchcancel', end); };
  }, [on]);
  return { pull, busy, drag };
}

export function Page({ title, eyebrow, sub, right, titleRight, children, onRefresh, brand }) {
  const { pull, busy, drag } = usePullToRefresh(onRefresh);
  return html`<div class="page">
    ${onRefresh && html`<div class="ptr ${busy ? 'busy' : ''} ${drag ? 'drag' : ''} ${pull >= 64 ? 'ready' : ''}" style=${`height:${pull}px;opacity:${Math.min(1, pull / 48)}`} aria-hidden=${!busy}>
      <svg viewBox="0 0 24 24" style=${busy ? '' : `transform:rotate(${pull * 4}deg)`}><path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5"/></svg>
    </div>`}
    <header class="nav">
      <div class="nav-inner"><div class=${`nav-title ${brand ? "brand" : ""}`}>${title}</div><div class="nav-right">${right}</div></div>
    </header>
    <div class="lt">
      ${eyebrow && html`<div class="eyebrow">${eyebrow}</div>`}
      ${titleRight ? html`<div class="lt-row"><h1 class=${`large-title ${brand ? "brand" : ""}`}>${title}</h1>${titleRight}</div>` : html`<h1 class=${`large-title ${brand ? "brand" : ""}`}>${title}</h1>`}
      ${sub && html`<div class="lt-sub">${sub}</div>`}
    </div>
    ${children}
  </div>`;
}

/* ---------- controls ---------- */
export function Segmented({ options, value, onChange, small }) {
  const idx = options.findIndex((o) => o.value === value);
  return html`<div class="seg ${small ? 'seg-sm' : ''}" role="tablist" style="--n:${options.length};--i:${Math.max(0, idx)}">
    ${idx >= 0 && html`<div class="seg-thumb"></div>`}
    ${options.map((o) => html`<button type="button" role="tab" aria-selected=${o.value === value} class=${o.value === value ? 'on' : ''}
      onClick=${() => { if (o.value !== value) { haptic(); onChange(o.value); } }}>${o.label}</button>`)}
  </div>`;
}
export function Toggle({ on, onChange, label }) {
  return html`<button type="button" class="toggle ${on ? 'on' : ''}" role="switch" aria-checked=${on} aria-label=${label}
    onClick=${() => { haptic(); onChange(!on); }}><span></span></button>`;
}
export function Group({ header, footer, children, className = '' }) {
  return html`<section class="group ${className}">
    ${header && html`<h2 class="group-h">${header}</h2>`}
    <div class="card list">${children}</div>
    ${footer && html`<p class="group-f">${footer}</p>`}
  </section>`;
}
// iconBg: a solid square behind the icon. tint: a soft square in that colour, with the icon drawn in it.
export function Row({ icon, iconBg, tint, title, sub, detail, chevron, onClick, children, danger, className = '' }) {
  const Tag = onClick ? 'button' : 'div';
  return html`<${Tag} type=${onClick ? 'button' : undefined} class="row ${onClick ? 'tap' : ''} ${danger ? 'danger' : ''} ${className}" onClick=${onClick}>
    ${icon && (tint ? html`<span class="row-ic tinted" style=${`--c:${tint}`}>${icon}</span>`
      : html`<span class="row-ic" style=${iconBg ? `background:${iconBg}` : ''}>${icon}</span>`)}
    <span class="row-main"><span class="row-title">${title}</span>${sub && html`<span class="row-sub">${sub}</span>`}</span>
    ${detail != null && html`<span class="row-detail">${detail}</span>`}
    ${children}
    ${chevron && html`<span class="row-chev">${Icon.chevron()}</span>`}
  </${Tag}>`;
}
export function Field({ label, children, hint }) {
  return html`<label class="field"><span class="field-l">${label}</span><span class="field-c">${children}</span>${hint && html`<span class="field-h">${hint}</span>`}</label>`;
}

/* ---------- line chart (plain SVG) ---------- */
// Names at the end of each line, nudged apart so two lines ending at the same value (both at 0, say)
// don't print on top of each other. Kept between top and bottom, 13px apart.
function endLabels(series, lastIdx, x, y, top, bottom, gap = 13) {
  const ls = series.map((s) => { const i = lastIdx(s.values); return i < 0 ? null : { name: s.name, color: s.color, x: x(i), y: y(s.values[i]) + 4 }; })
    .filter(Boolean).sort((a, b) => a.y - b.y);
  for (let i = 1; i < ls.length; i++) ls[i].y = Math.max(ls[i].y, ls[i - 1].y + gap);
  for (let i = ls.length - 1; i >= 0; i--) ls[i].y = Math.min(ls[i].y, i === ls.length - 1 ? bottom : ls[i + 1].y - gap);
  ls.forEach((l) => { l.y = Math.max(top, l.y); });
  return ls;
}
// series: [{ name, color, values: (number|null)[] }], keys: dayKey[] aligned with values
// labels: optional names for each point (e.g. weeks), used on the x axis and in the tip instead of the day's date
export function LineChart({ series, keys, labels, tips = labels, ends = true, yMin = 0, yMax = 10, yTicks = [0, 5, 10], yFmt = (v) => v, height = 180, unit = '', empty = 'No check-ins yet. Your trend will show up here.' }) {
  const ref = useRef();
  const w = useWidth(ref);
  const [hover, setHover] = useState(null);
  const multi = series.length > 1 && ends; // names at the line ends (off when a legend is shown above instead)
  const longest = Math.max(...yTicks.map((t) => String(yFmt(t)).length));
  const P = { l: Math.max(30, 14 + longest * 7), r: multi ? 44 : 12, t: 12, b: 24 };
  const iw = Math.max(10, w - P.l - P.r), ih = height - P.t - P.b;
  const n = keys.length;
  const x = (i) => P.l + (n <= 1 ? iw / 2 : (i / (n - 1)) * iw);
  const y = (v) => P.t + ih - ((v - yMin) / (yMax - yMin)) * ih;
  const pathFor = (vals) => {
    let d = '', pen = false;
    vals.forEach((v, i) => { if (v == null) { pen = false; return; } d += `${pen ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`; pen = true; });
    return d;
  };
  // Renu's ('ai') line: one smooth curve through every logged day, gaps skipped (Catmull-Rom turned into Béziers)
  const smoothFor = (vals) => {
    const pts = vals.map((v, i) => (v == null ? null : [x(i), y(v)])).filter(Boolean);
    if (pts.length < 2) return { d: '', pts };
    // Monotone curve (Fritsch-Butland): smooth, but never swings above a peak or below a dip between two points
    const sl = pts.slice(1).map((p, i) => (p[1] - pts[i][1]) / ((p[0] - pts[i][0]) || 1));
    const tan = pts.map((_, i) => (i === 0 ? sl[0] : i === pts.length - 1 ? sl[i - 1] : sl[i - 1] * sl[i] <= 0 ? 0 : 2 / (1 / sl[i - 1] + 1 / sl[i])));
    let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p1 = pts[i]; const p2 = pts[i + 1]; const h = (p2[0] - p1[0]) / 3;
      const c1 = [p1[0] + h, p1[1] + tan[i] * h];
      const c2 = [p2[0] - h, p2[1] - tan[i + 1] * h];
      d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    return { d, pts };
  };
  const smoothArea = (vals) => { const { d, pts } = smoothFor(vals); return d ? `${d}L${pts[pts.length - 1][0].toFixed(1)},${(P.t + ih).toFixed(1)}L${pts[0][0].toFixed(1)},${(P.t + ih).toFixed(1)}Z` : ''; };
  // The shape under a line, down to the bottom of the chart (one piece per unbroken run of days)
  const areaFor = (vals) => {
    let d = ''; let run = [];
    const close = () => { if (run.length > 1) d += `M${x(run[0]).toFixed(1)},${(P.t + ih).toFixed(1)}${run.map((i) => `L${x(i).toFixed(1)},${y(vals[i]).toFixed(1)}`).join('')}L${x(run[run.length - 1]).toFixed(1)},${(P.t + ih).toFixed(1)}Z`; run = []; };
    vals.forEach((v, i) => { if (v == null) close(); else run.push(i); });
    close();
    return d;
  };
  const lastIdx = (vals) => { for (let i = vals.length - 1; i >= 0; i--) if (vals[i] != null) return i; return -1; };
  const hasData = series.some((s) => s.values.some((v) => v != null));
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const px = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
    const i = Math.round(((px - P.l) / iw) * (n - 1));
    setHover(Math.max(0, Math.min(n - 1, i)));
  };
  const xl = n > 1 ? [0, Math.floor((n - 1) / 2), n - 1] : [0];
  const tipLeft = hover != null ? Math.max(4, Math.min(w - 132, x(hover) - 64)) : 0;
  return html`<div class="chart" ref=${ref}>
    <svg width=${w} height=${height} role="img" aria-label=${series.map((s) => s.name).join(' and ') + ' chart'}
      onPointerMove=${onMove} onPointerDown=${onMove} onPointerLeave=${() => setHover(null)} onTouchMove=${onMove} onTouchEnd=${() => setHover(null)}>
      ${yTicks.map((t) => html`<g><line x1=${P.l} x2=${P.l + iw} y1=${y(t)} y2=${y(t)} class="grid" /><text x=${P.l - 8} y=${y(t) + 4} class="axis" text-anchor="end">${yFmt(t)}</text></g>`)}
      ${xl.map((i) => html`<text x=${x(i)} y=${height - 6} class="axis" text-anchor=${i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}>${labels ? labels[i] : fmtDate(keys[i], { day: 'numeric', month: 'short' })}</text>`)}
      <defs><linearGradient id="aiLine" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#5AC8FA" /><stop offset="1" stop-color="#A26BFF" /></linearGradient>
        <linearGradient id="aiFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7F8CFF" stop-opacity="0.32" /><stop offset="1" stop-color="#5AC8FA" stop-opacity="0" /></linearGradient>
        <clipPath id=${`aiClip${height}`}><rect x="0" y="0" width=${w} height=${P.t + ih + 1} /></clipPath></defs>
      ${series.filter((s) => s.color === 'ai').map((s) => html`<path class="ai-area" d=${smoothArea(s.values)} fill="url(#aiFill)" stroke="none" clip-path=${`url(#aiClip${height})`} />`)}
      ${series.map((s) => html`<path d=${s.color === 'ai' ? smoothFor(s.values).d : pathFor(s.values)} fill="none" clip-path=${s.color === 'ai' ? `url(#aiClip${height})` : undefined} class=${s.color === 'ai' ? 'ai-line' : ''} stroke=${s.color === 'ai' ? 'url(#aiLine)' : s.color} stroke-width=${s.color === 'ai' ? 2.5 : 2} stroke-linejoin="round" stroke-linecap="round" />`)}
      ${series.map((s) => s.values.map((v, i) => {
        const isolated = v != null && (s.color === 'ai' ? s.values.filter((z) => z != null).length === 1 : s.values[i - 1] == null && s.values[i + 1] == null);
        return isolated ? html`<circle cx=${x(i)} cy=${y(v)} r="4" fill=${s.color === 'ai' ? '#7FA2FF' : s.color} stroke="var(--card)" stroke-width="2" />` : null;
      }))}
      ${multi && endLabels(series, lastIdx, x, y, P.t + 4, P.t + ih + 4).map((l) => html`<text x=${l.x + 6} y=${l.y} class="dlabel">${l.name}</text>`)}
      ${hover != null && html`<g>
        <line x1=${x(hover)} x2=${x(hover)} y1=${P.t} y2=${P.t + ih} class="cross" />
        ${series.map((s) => s.values[hover] != null && html`<circle cx=${x(hover)} cy=${y(s.values[hover])} r="5" fill=${s.color === 'ai' ? '#7FA2FF' : s.color} stroke="var(--card)" stroke-width="2" />`)}
      </g>`}
    </svg>
    ${!hasData && html`<div class="chart-empty">${empty}</div>`}
    ${hover != null && hasData && html`<div class="tip" style="left:${tipLeft}px">
      <div class="tip-d">${tips ? tips[hover] : fmtDate(keys[hover], { weekday: 'short', day: 'numeric', month: 'short' })}</div>
      ${series.map((s) => html`<div class="tip-r"><i style="background:${s.color}"></i>${s.name}<b>${s.values[hover] == null ? '—' : yFmt(s.values[hover]) + unit}</b></div>`)}
    </div>`}
  </div>`;
}
export function Legend({ series }) {
  return html`<div class="legend">${series.map((s) => html`<span><i style="background:${s.color}"></i>${s.name}</span>`)}</div>`;
}

/* ---------- misc ---------- */
// One look for every "nothing here yet" screen: a small tinted line icon, a bold line, one sentence, and
// (optionally) one button to get started. Same as Activity's "You're all caught up".
export function Empty({ icon, color = '#3B9BFF', title, text, action, actionLabel, onAction }) {
  return html`<div class="card act-empty">
    ${icon && html`<div class="act-empty-ic" style=${`--c:${color}`}>${icon}</div>`}
    <b>${title}</b>${text && html`<p class="muted">${text}</p>`}
    ${actionLabel && html`<button class="btn btn-primary act-empty-btn" onClick=${onAction}>${actionLabel}</button>`}
    ${action}
  </div>`;
}
// toast('Saved'), or with a button: toast('Cleared', { action: { label: 'Undo', onClick }, ms: 4500 })
export function toast(msg, { action, ms } = {}) {
  const el = document.createElement('div');
  el.className = 'toast' + (action ? ' has-action' : '');
  el.setAttribute('role', 'status');
  const t = document.createElement('span'); t.textContent = msg; el.appendChild(t);
  const hide = () => { el.classList.remove('show'); setTimeout(() => el.remove(), 400); };
  if (action) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'toast-btn'; b.textContent = action.label;
    b.onclick = () => { haptic(10); action.onClick(); clearTimeout(timer); hide(); };
    el.appendChild(b);
  }
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  const timer = setTimeout(hide, ms || (action ? 4500 : 2200));
}

/* ---------- loading placeholders ---------- */
export function Skeleton({ rows = 3, avatar = false }) {
  return html`<div class="card list skel" aria-label="Loading" role="status">${Array.from({ length: rows }, (_, i) => html`<div class="row" key=${i}>
    ${avatar && html`<i class="sk sk-av"></i>`}<span class="row-main"><i class="sk sk-l" style=${`width:${55 + ((i * 17) % 35)}%`}></i><i class="sk sk-s"></i></span>
  </div>`)}</div>`;
}

/* ---------- load a screen's code only when it's first shown ---------- */
// const Game = lazy(() => import('./game.js'), 'FlowGame') gives a component that fetches game.js the first
// time it renders (shows `fallback` meanwhile), then behaves exactly like FlowGame. load() can also be
// called early to warm it up. The service worker keeps every file cached, so this works offline too.
// If a part of the app won't load, it's almost always because a new version went live while this one was open
// and its files have moved on. Reload once onto the new version (at most once a minute), and tell the admin page.
export function loadFailed(e) {
  try {
    import('./api.js').then((A) => A.reportError('lazy', `Couldn’t load a screen: ${String(e?.message || e).slice(0, 160)}`, '')).catch(() => {});
    const last = Number(sessionStorage.getItem('renuvia.lazyReload') || 0);
    if (Date.now() - last > 60000) { sessionStorage.setItem('renuvia.lazyReload', String(Date.now())); location.reload(); return true; }
  } catch { /* storage blocked: fall through to the message */ }
  return false;
}
export function lazy(importer, name, fallback = null) {
  let Comp = null;
  let promise = null;
  const load = () => (promise ||= importer().then((m) => { Comp = m[name]; return Comp; }).catch((e) => { promise = null; loadFailed(e); throw e; }));
  function Lazy(props) {
    const [, setReady] = useState(!!Comp);
    const [failed, setFailed] = useState(false);
    useEffect(() => { if (!Comp) load().then(() => setReady(true), () => setFailed(true)); }, []);
    if (Comp) return html`<${Comp} ...${props} />`;
    if (failed) return html`<div class="lazy-fail" role="alert">Couldn’t open this. Check your connection and try again.</div>`;
    return typeof fallback === 'function' ? fallback(props) : fallback;
  }
  Lazy.load = load;
  return Lazy;
}

// The same for screens opened by a function: lazyOpen(() => import('./privacy.js'), 'openPrivacy') gives a function
// that loads privacy.js the first time it's called, then opens it. Rarely used screens stay out of the start-up.
export function lazyOpen(importer, name) {
  return (...args) => importer().then((m) => m[name](...args)).catch((e) => { if (!loadFailed(e)) toast('Couldn’t open this. Check your connection and try again.'); });
}

/* ---------- tap glow ---------- */
// A quick soft light that blooms from where your finger touched a main button or card, then fades (about half a
// second). Skipped with Reduce Motion. Added as a temporary element so it never clashes with a card's own effects.
const GLOW_ON = '.btn, .card.tap, .bot-send, .bot-btn, .bwo-btns button, .bot-sug, .ci-sos, .sup-sos, .sup-slip';
if (typeof document !== 'undefined') {
  document.addEventListener('pointerdown', (e) => {
    const el = e.target.closest?.(GLOW_ON);
    if (!el || el.disabled || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const glow = document.createElement('span');
    glow.className = 'tap-glow';
    const d = Math.max(box.width, box.height) * 2.2;
    glow.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - box.left - d / 2}px;top:${e.clientY - box.top - d / 2}px`;
    const fixPos = cs.position === 'static';
    const fixClip = cs.overflow === 'visible';
    if (fixPos) el.style.position = 'relative';
    if (fixClip) el.style.overflow = 'hidden';
    el.appendChild(glow);
    setTimeout(() => { glow.remove(); if (fixPos) el.style.position = ''; if (fixClip) el.style.overflow = ''; }, 650);
  }, { passive: true });
}
