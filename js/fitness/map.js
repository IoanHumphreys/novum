// A route on a real map: OpenStreetMap tiles (tinted dark to match Novum), the route drawn on top,
// start and finish dots, and the credit OpenStreetMap's licence asks for. No map library: the tiles
// are laid out with the same maths every web map uses (Web Mercator, 256-pixel tiles).
// Map data © OpenStreetMap contributors (ODbL). Tiles from tile.openstreetmap.org, used lightly:
// a fixed picture per route, cached by the service worker. See js/credits.js.
import { useState, useEffect, useRef } from '../../vendor/preact-htm.js';
import { html } from '../ui.js';

const TILE = 256;
const tileURL = (z, x, y) => `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
// World pixels at zoom z
const px = ([lat, lng], z) => {
  const n = TILE * 2 ** z;
  const s = Math.sin(Math.max(-85, Math.min(85, lat)) * Math.PI / 180);
  return [((lng + 180) / 360) * n, (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n];
};

// The biggest zoom where the whole route fits inside w × h with some room round the edge
function fit(pts, w, h, pad = 28) {
  for (let z = 17; z >= 2; z--) {
    const xy = pts.map((p) => px(p, z));
    const xs = xy.map((p) => p[0]), ys = xy.map((p) => p[1]);
    if (Math.max(...xs) - Math.min(...xs) <= w - pad * 2 && Math.max(...ys) - Math.min(...ys) <= h - pad * 2) {
      return { z, cx: (Math.max(...xs) + Math.min(...xs)) / 2, cy: (Math.max(...ys) + Math.min(...ys)) / 2 };
    }
  }
  const c = px(pts[0], 2);
  return { z: 2, cx: c[0], cy: c[1] };
}

// Width of the box on screen, so the map is sharp at any size
function useWidth(fallback = 360) {
  const ref = useRef();
  const [w, setW] = useState(fallback);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const set = () => setW(Math.round(el.clientWidth) || fallback);
    set();
    if (!window.ResizeObserver) return undefined;
    const ro = new ResizeObserver(set); ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}

// pts: [[lat, lng], …]. follow: keep the newest point in the middle at street zoom (while recording).
export function RouteMap({ pts, color = '#FF9F0A', height = 220, follow = false, className = '' }) {
  const [ref, w] = useWidth();
  const h = height;
  if (!pts || !pts.length) {
    return html`<div ref=${ref} class="rmap empty ${className}" style=${`height:${h}px`}><span>Waiting for GPS…</span></div>`;
  }
  const view = follow ? (() => { const c = px(pts[pts.length - 1], 16); return { z: 16, cx: c[0], cy: c[1] }; })() : fit(pts, w, h);
  const { z, cx, cy } = view;
  const left = cx - w / 2, top = cy - h / 2;
  const n = 2 ** z;
  const tiles = [];
  for (let ty = Math.floor(top / TILE); ty <= Math.floor((top + h) / TILE); ty++) {
    if (ty < 0 || ty >= n) continue;
    for (let tx = Math.floor(left / TILE); tx <= Math.floor((left + w) / TILE); tx++) {
      const wx = ((tx % n) + n) % n;
      tiles.push(html`<img key=${`${z}/${tx}/${ty}`} src=${tileURL(z, wx, ty)} alt="" draggable="false" decoding="async"
        style=${`left:${Math.round(tx * TILE - left)}px;top:${Math.round(ty * TILE - top)}px`} />`);
    }
  }
  const xy = pts.map((p) => { const q = px(p, z); return [+(q[0] - left).toFixed(1), +(q[1] - top).toFixed(1)]; });
  const d = `M${xy.map((p) => p.join(' ')).join('L')}`;
  const [sx, sy] = xy[0], [ex, ey] = xy[xy.length - 1];
  return html`<div ref=${ref} class="rmap ${className}" style=${`height:${h}px;--rc:${color}`}>
    <div class="rmap-tiles" aria-hidden="true">${tiles}</div>
    <svg class="rmap-line" width=${w} height=${h} viewBox=${`0 0 ${w} ${h}`} aria-hidden="true">
      <path d=${d} class="glow" /><path d=${d} class="line" />
      ${!follow && xy.length > 1 && html`<circle cx=${sx} cy=${sy} r="6" class="start" />`}
      <circle cx=${ex} cy=${ey} r=${follow ? 8 : 6} class=${follow ? 'here' : 'end'} />
    </svg>
    <a class="rmap-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>
  </div>`;
}
