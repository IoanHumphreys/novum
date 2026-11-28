// Maths for runs, walks and rides: distance between GPS points, keeping a route small enough to sync,
// km or mile splits, pace and speed text, and personal bests (fastest 1k, 5k, 10k, longest).
// No screen code here, so it can be tested on its own.

export const KINDS = {
  run: { l: 'Run', verb: 'Running', e: '🏃', c: '#FF9F0A', pace: true, stop: 0.6, max: 12 },
  walk: { l: 'Walk', verb: 'Walking', e: '🚶', c: '#30D158', pace: true, stop: 0.35, max: 5 },
  ride: { l: 'Ride', verb: 'Cycling', e: '🚴', c: '#3B9BFF', pace: false, stop: 1.2, max: 30 },
};
export const kindOf = (k) => KINDS[k] || KINDS.run;

export const UNIT = { km: { m: 1000, l: 'km', speed: 'km/h' }, mi: { m: 1609.344, l: 'mi', speed: 'mph' } };
export const unitOf = (s) => UNIT[s?.fitness?.units] || UNIT.km;

// Metres between two [lat, lng] points
export function dist(a, b) {
  const R = 6371e3, r = Math.PI / 180;
  const dLat = (b[0] - a[0]) * r, dLng = (b[1] - a[1]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

/* ---------- live tracking ---------- */
// The live session: t = { pts: [[lat, lng, ms, gap?]], m, secs, paused: false | 'auto' | 'hand',
// still (seconds without moving), upto (ms the moving time is counted up to), pauses: [[from, to]] }.
// pts[i][3] = 1 starts a new stretch after a pause by hand: no distance or time is counted from the point before.
export const newTrack = (at) => ({ pts: [], m: 0, secs: 0, paused: false, still: 0, upto: at, pauses: [] });

// One GPS fix in: decides whether to keep it, adds distance and moving time, and works out auto-pause.
// Changes t in place and says what happened.
export function addFix(t, fix, kind, { autoPause = true } = {}) {
  const K = kindOf(kind);
  const { lat, lng, acc, at } = fix;
  if (!(acc <= 35)) return 'inaccurate'; // poor fixes (e.g. indoors) make the line zig-zag
  if (t.paused === 'hand') return 'paused';
  const last = t.pts[t.pts.length - 1];
  const p = [lat, lng, at];
  if (!last || t.gap) { if (t.gap && last) p[3] = 1; t.gap = false; t.pts.push(p); t.upto = at; return 'first'; }
  const dt = (at - last[2]) / 1000;
  if (dt <= 0) return 'old';
  const d = dist(last, p);
  if (d / dt > K.max * 1.6 && dt < 60) return 'jump'; // a GPS glitch, not you
  // Coming out of auto-pause needs clear movement, so GPS drift at the lights doesn't restart it
  if (d < Math.max(t.paused === 'auto' ? 12 : 6, acc * (t.paused === 'auto' ? 1.2 : 0.6))) {
    // Hardly moved. The last point stays as the anchor, so slow progress still adds up.
    t.still += (at - Math.max(t.upto, last[2])) / 1000;
    if (autoPause && !t.paused && t.still >= 8) { t.paused = 'auto'; t.pauses.push([at, at]); t.upto = at; return 'autopause'; }
    if (!t.paused) { t.secs += Math.max(0, at - t.upto) / 1000; }
    else t.pauses[t.pauses.length - 1][1] = at;
    t.upto = at;
    return 'still';
  }
  // Moving
  const wasAuto = t.paused === 'auto';
  if (wasAuto) { t.pauses[t.pauses.length - 1][1] = at; t.paused = false; }
  t.still = 0;
  // A long gap (the phone stopped tracking with the screen locked) counts only if you were plausibly moving
  const gapS = Math.max(0, at - t.upto) / 1000;
  t.secs += gapS > 600 && d / gapS < K.stop ? 0 : gapS;
  t.m += d;
  t.pts.push(p);
  t.upto = at;
  return wasAuto ? 'resume' : 'move';
}
// Pause and resume by hand
export function pauseTrack(t, at) { if (t.paused === 'hand') return; if (t.paused !== 'auto') t.pauses.push([at, at]); t.paused = 'hand'; }
export function resumeTrack(t, at) { if (t.paused !== 'hand') return; t.pauses[t.pauses.length - 1][1] = at; t.paused = false; t.still = 0; t.upto = at; t.gap = true; }
// Moving seconds right now (counts the time since the last fix while you're not paused)
export const liveSecs = (t, now) => t.secs + (t.paused || !t.pts.length ? 0 : Math.max(0, Math.min(now - t.upto, 15000)) / 1000);

/* ---------- making a route small enough to sync ---------- */
// Drop points that sit on a nearly straight line (Ramer–Douglas–Peucker, tolerance in metres)
export function simplify(pts, tol = 6) {
  if (pts.length < 3) return pts.slice();
  const lat0 = pts[0][0] * Math.PI / 180;
  const xy = pts.map((p) => [p[1] * 111320 * Math.cos(lat0), p[0] * 110540]);
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    let far = -1, fd = 0;
    const [ax, ay] = xy[a], [bx, by] = xy[b];
    const L = Math.hypot(bx - ax, by - ay) || 1e-9;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs((bx - ax) * (ay - xy[i][1]) - (ax - xy[i][0]) * (by - ay)) / L;
      if (d > fd) { fd = d; far = i; }
    }
    if (far > 0 && fd > tol) { keep[far] = 1; stack.push([a, far], [far, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
// Simplify harder until the route is at most `max` points
export function slim(pts, max = 400) {
  let tol = 4, out = simplify(pts, tol);
  while (out.length > max && tol < 200) { tol *= 1.6; out = simplify(pts, tol); }
  return out;
}

// Google's encoded polyline (5 decimals, about 1 m): a 400-point route is roughly 3 KB
export function encode(pts) {
  let out = '', pLat = 0, pLng = 0;
  const enc = (v) => { v = v < 0 ? ~(v << 1) : v << 1; let s = ''; while (v >= 0x20) { s += String.fromCharCode((0x20 | (v & 0x1f)) + 63); v >>= 5; } return s + String.fromCharCode(v + 63); };
  for (const p of pts) {
    const lat = Math.round(p[0] * 1e5), lng = Math.round(p[1] * 1e5);
    out += enc(lat - pLat) + enc(lng - pLng); pLat = lat; pLng = lng;
  }
  return out;
}
export function decode(str) {
  const pts = []; let i = 0, lat = 0, lng = 0;
  const dec = () => { let r = 0, sh = 0, b; do { b = str.charCodeAt(i++) - 63; r |= (b & 0x1f) << sh; sh += 5; } while (b >= 0x20); return r & 1 ? ~(r >> 1) : r >> 1; };
  while (i < (str || '').length) { lat += dec(); lng += dec(); pts.push([lat / 1e5, lng / 1e5]); }
  return pts;
}

/* ---------- splits and bests (from the full-detail points, before slimming) ---------- */
// Moving seconds for each whole km or mile, plus the part at the end
export function splits(pts, unitM, pauses = []) {
  const out = []; let m = 0, next = unitM, lastT = pts[0]?.[2] || 0, acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const d = segM(pts, i);
    const dt = segS(pts, i, pauses);
    if (m + d >= next && d > 0) {
      const f = (next - m) / d;
      out.push(Math.round(acc + dt * f));
      acc = dt * (1 - f);
      next += unitM;
    } else acc += dt;
    m += d; lastT = pts[i][2];
  }
  return { full: out, rest: m > next - unitM ? { m: m - (next - unitM), s: Math.round(acc) } : null, lastT };
}
const pausedBetween = (pauses, a, b) => pauses.reduce((n, [s, e]) => n + Math.max(0, Math.min(b, e) - Math.max(a, s)) / 1000, 0);
// Distance and moving time from point i-1 to i (nothing across the jump after a pause by hand)
const segM = (pts, i) => (pts[i][3] ? 0 : dist(pts[i - 1], pts[i]));
const segS = (pts, i, pauses) => (pts[i][3] ? 0 : Math.max(0, (pts[i][2] - pts[i - 1][2]) / 1000 - pausedBetween(pauses, pts[i - 1][2], pts[i][2])));

// Fastest time over each distance inside one route (two-pointer over cumulative distance and time)
export const BEST_DISTS = [{ k: '1k', m: 1000, l: '1 km' }, { k: '1mi', m: 1609.344, l: '1 mile' }, { k: '5k', m: 5000, l: '5 km' }, { k: '10k', m: 10000, l: '10 km' }, { k: 'half', m: 21097.5, l: 'Half marathon' }];
export function fastest(pts, pauses = []) {
  const cd = [0], ct = [0];
  for (let i = 1; i < pts.length; i++) {
    cd.push(cd[i - 1] + segM(pts, i));
    ct.push(ct[i - 1] + segS(pts, i, pauses));
  }
  const best = {};
  for (const B of BEST_DISTS) {
    if (cd[cd.length - 1] < B.m) continue;
    let j = 0, top = Infinity;
    for (let i = 1; i < cd.length; i++) {
      while (j < i && cd[i] - cd[j + 1] >= B.m) j++;
      if (cd[i] - cd[j] >= B.m) {
        // scale to exactly the distance (the window is a little longer)
        const s = (ct[i] - ct[j]) * (B.m / (cd[i] - cd[j]));
        if (s < top) top = s;
      }
    }
    if (top < Infinity) best[B.k] = Math.round(top);
  }
  return best;
}
// A session logged by hand: assume an even pace
export function evenBests(m, secs) {
  const best = {};
  for (const B of BEST_DISTS) if (m >= B.m && secs > 0) best[B.k] = Math.round(secs * (B.m / m));
  return best;
}
// Which bests this session beats (runs only; a ride or walk keeps its own list): ['5k', 'long', …]
export function newBests(list, c) {
  const same = list.filter((x) => x.kind === c.kind && x.id !== c.id && x.start < c.start);
  const out = [];
  for (const [k, v] of Object.entries(c.best || {})) {
    const prev = same.map((x) => x.best?.[k]).filter(Boolean);
    if (prev.length && v < Math.min(...prev)) out.push(k);
  }
  if (same.length && c.m > Math.max(...same.map((x) => x.m || 0))) out.push('long');
  return out;
}

/* ---------- text ---------- */
export const clock = (secs) => {
  const t = Math.max(0, Math.round(secs)); const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = String(t % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
};
export const distText = (m, U) => { const v = m / U.m; return v >= 100 ? v.toFixed(0) : v.toFixed(2); };
// Pace (min per km or mile) for walking and running, speed for cycling
export function paceText(m, secs, U, kind) {
  if (!(m > 5) || !(secs > 0)) return kindOf(kind).pace ? '–:––' : '0.0';
  if (!kindOf(kind).pace) return ((m / U.m) / (secs / 3600)).toFixed(1);
  const p = secs / (m / U.m);
  return p > 5999 ? '–:––' : clock(p);
}
export const paceUnit = (U, kind) => (kindOf(kind).pace ? `/${U.l}` : U.speed);
