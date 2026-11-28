// Your recovery garden: a little world drawn from your own progress. Grass grows every day you stay quit,
// each craving beaten with SOS plants a flower, each milestone grows a tree, and £100 saved digs a pond.
// A slip doesn't destroy anything (it all uses your best run and lifetime totals). Buddies can visit it on
// your profile and water it, which arrives like a cheer.
import { useState } from '../vendor/preact-htm.js';
import * as S from './store.js';
import * as A from './api.js';
import { html, haptic, openSheet, SheetBar, toast, Toggle, Icon } from './ui.js';
import { MILESTONES } from './content.js';

const DAY = 864e5;

// The numbers a garden is drawn from (also shared with buddies in your streak card)
export function gardenOf(s, now = Date.now()) {
  const best = Math.max(0, ...s.quits.map((q) => S.bestRun(q, now)));
  const cur = Math.max(0, ...s.quits.map((q) => S.quitElapsed(q, now)));
  const saved = s.quits.reduce((a, q) => a + S.lifetimeSaved(q, now), 0);
  return {
    days: Math.floor(cur / DAY),
    flowers: s.cravings.filter((c) => c.beaten).length,
    trees: MILESTONES.filter((m) => m.days >= 7 && best >= m.days * DAY).map((m) => m.days),
    pond: saved >= 100,
  };
}

// Small seeded random numbers, so a garden looks the same every time (and on a buddy's phone)
function rng(seed) {
  let h = 2166136261;
  for (const ch of String(seed)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// Soft, modern illustration: layered hills, rounded shaded trees, tulips and daisies, drifting clouds and
// swaying grass, under a sky that follows the time of day. Everything is drawn here (no artwork to licence).
const PETALS = ['#FF7AA2', '#FFB347', '#B98CFF', '#FF6B6B', '#FFFFFF', '#7CC8FF', '#FFD36E'];
const TREE = { 7: 0.6, 14: 0.7, 30: 0.82, 90: 0.95, 100: 1, 182: 1.12, 365: 1.3 };
// Sky by time of day: [top, middle, horizon]
function skyFor(h) {
  if (h >= 21 || h < 5) return { k: 'night', c: ['#0a1230', '#16244d', '#2a3a6b'] };
  if (h < 8) return { k: 'dawn', c: ['#4d5fae', '#d98fa0', '#ffd1a6'] };
  if (h < 17) return { k: 'day', c: ['#3f8fe6', '#8cc6f2', '#dcf0ff'] };
  return { k: 'dusk', c: ['#3a3b8a', '#d9727e', '#ffb877'] };
}
const BUTTERFLY = 'M0 0 c -4 -5 -9 -2 -6 2 c -3 4 2 6 6 -2 c 4 8 9 6 6 2 c 3 -4 -2 -7 -6 -2';

export function Garden({ g, seed = 'novum', watered = false, height = 170 }) {
  const r = rng(seed);
  const W = 360, H = 180, ground = 120;
  const sky = skyFor(new Date().getHours());
  const night = sky.k === 'night';
  const grow = g.days > 0;
  const grass = Math.min(70, Math.round(g.days * 1.4));
  const flowers = Math.min(60, g.flowers);
  // Places on the front meadow, back to front so nearer things draw on top
  const spots = Array.from({ length: 160 }, () => ({ x: 10 + r() * (W - 20), y: ground + 14 + r() * (H - ground - 20) })).sort((a, b) => a.y - b.y);
  // Each garden's gradients get their own ids, so two on one screen don't borrow each other's
  const gid = `g${String(seed).replace(/\W/g, '')}${watered ? 'w' : ''}${grow ? 'd' : ''}${sky.k}`;
  const u = (id) => `url(#${gid}${id})`;
  const treeX = g.trees.map((_, i) => 34 + ((i + 0.5) / Math.max(1, g.trees.length)) * (W - 68) + (r() - 0.5) * 16);
  // Greens get richer as you grow (and when a buddy has watered it); earthy before day one; dusky at night
  const G = night ? { f: ['#24406a', '#1d3558'], m: ['#1f4d4f', '#173c3f'], n: ['#1d5a3e', '#123f2b'] }
    : !grow ? { f: ['#b9c9a0', '#9fb489'], m: ['#a5a372', '#8a8758'], n: ['#9c8a5a', '#7b6b44'] }
      : watered ? { f: ['#a6dcb6', '#86c79c'], m: ['#58c27a', '#3ba45e'], n: ['#45b866', '#2c8f4b'] }
        : { f: ['#9fd0b0', '#7fbb97'], m: ['#5fb67a', '#43995e'], n: ['#4daa63', '#2f8248'] };
  const lin = (id, [a, b]) => html`<linearGradient id=${gid + id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color=${a} /><stop offset="1" stop-color=${b} /></linearGradient>`;
  const sunY = sky.k === 'day' || night ? 34 : 70;
  const cloud = (x, y, sc, cls) => html`<g class=${`g-cloud ${cls}`} opacity=${night ? 0.12 : 0.85}><g transform=${`translate(${x} ${y}) scale(${sc})`} fill="#fff">
    <ellipse cx="0" cy="6" rx="26" ry="9" /><circle cx="-10" cy="2" r="10" /><circle cx="6" cy="-2" r="13" /><circle cx="18" cy="4" r="8" /></g></g>`;
  const hill = (y0, c1, c2, c3, c4, c5, end) => `M0 ${y0} C ${c1} ${c2} ${c3} S ${c4} ${c5} ${end} V ${H} H 0 Z`;

  const tree = (d, i) => {
    const sc = TREE[d] || 1, x = treeX[i], base = ground + 6, h = 40 * sc, pine = r() < 0.3, top = base - h;
    return html`<g key=${'t' + d} class="g-tree">
      <ellipse cx=${x} cy=${base} rx=${16 * sc} ry=${3.2 * sc} fill="#000" opacity="0.18" />
      <path d=${`M${x - 3.2 * sc} ${base} L ${x - 1.6 * sc} ${top} L ${x + 1.6 * sc} ${top} L ${x + 3.2 * sc} ${base} Z`} fill=${night ? '#4a3a33' : '#8a5f3d'} />
      ${pine
        ? html`<path d=${`M${x} ${top - 34 * sc} C ${x + 6 * sc} ${top - 20 * sc} ${x + 20 * sc} ${top + 4 * sc} ${x + 16 * sc} ${top + 10 * sc} L ${x - 16 * sc} ${top + 10 * sc} C ${x - 20 * sc} ${top + 4 * sc} ${x - 6 * sc} ${top - 20 * sc} ${x} ${top - 34 * sc} Z`} fill=${u('leaf')} />`
        : html`<circle cx=${x - 10 * sc} cy=${top + 4 * sc} r=${12 * sc} fill=${u('leaf')} /><circle cx=${x + 10 * sc} cy=${top + 2 * sc} r=${13 * sc} fill=${u('leaf')} /><circle cx=${x} cy=${top - 10 * sc} r=${16 * sc} fill=${u('leaf')} />
          <ellipse cx=${x - 5 * sc} cy=${top - 16 * sc} rx=${5 * sc} ry=${3 * sc} fill="#fff" opacity="0.18" />`}
      ${d >= 365 && [0, 1, 2, 3, 4, 5].map((k) => html`<circle key=${k} cx=${x + (r() - 0.5) * 30 * sc} cy=${top - 6 * sc + (r() - 0.5) * 20 * sc} r="2.4" fill="#ffc2dc" />`)}
      ${d >= 100 && d < 365 && [0, 1, 2].map((k) => html`<circle key=${k} cx=${x + (r() - 0.5) * 24 * sc} cy=${top - 4 * sc + (r() - 0.5) * 16 * sc} r="2.3" fill="#ff6b6b" />`)}
    </g>`;
  };

  const blade = (p) => {
    const x = p.x + (r() - 0.5) * 6, hh = 7 + r() * 6, tip = x + (r() - 0.5) * 3;
    const c = r() > 0.5 ? (night ? '#3f8a63' : '#86da74') : (night ? '#2f6e4e' : '#5cbf5a');
    return html`<path d=${`M${x - 1.4} ${p.y} Q ${x - 0.5} ${p.y - hh * 0.6} ${tip} ${p.y - hh} Q ${x + 0.6} ${p.y - hh * 0.6} ${x + 1.4} ${p.y} Z`} fill=${c} />`;
  };

  const flower = (i) => {
    const p = spots[(i * 13 + 5) % spots.length], c = PETALS[Math.floor(r() * PETALS.length)], y = p.y - 8, tulip = r() < 0.5;
    const petal = (a) => { const px = p.x + Math.cos((a * Math.PI) / 180) * 2.6, py = y - 2 + Math.sin((a * Math.PI) / 180) * 2.6; return html`<ellipse key=${a} cx=${px} cy=${py} rx="1.9" ry="1.3" transform=${`rotate(${a} ${px} ${py})`} fill=${c} />`; };
    return html`<g key=${'f' + i} class="g-flower" style=${`animation-delay:${(i % 10) * 0.07}s`}>
      <path d=${`M${p.x} ${p.y} Q ${p.x + 1} ${p.y - 4} ${p.x} ${y}`} stroke=${night ? '#2f6e4e' : '#3f9a4a'} stroke-width="1.2" fill="none" />
      <path d=${`M${p.x} ${p.y - 3} q 4 -1 5 -4 q -4 0 -5 4`} fill=${night ? '#2f6e4e' : '#4caf50'} />
      ${tulip
        ? html`<path d=${`M${p.x - 3} ${y} Q ${p.x - 3.4} ${y - 5} ${p.x - 1.6} ${y - 6} L ${p.x} ${y - 3.6} L ${p.x + 1.6} ${y - 6} Q ${p.x + 3.4} ${y - 5} ${p.x + 3} ${y} Q ${p.x} ${y + 2.2} ${p.x - 3} ${y} Z`} fill=${c} />`
        : html`${[0, 60, 120, 180, 240, 300].map(petal)}<circle cx=${p.x} cy=${y - 2} r="1.5" fill="#ffcf4d" />`}
    </g>`;
  };

  return html`<svg class=${`garden ${watered ? 'watered' : ''}`} viewBox=${`0 0 ${W} ${H}`} width="100%" height=${height} preserveAspectRatio="xMidYMid slice" role="img"
    aria-label=${`A garden with ${g.trees.length} tree${g.trees.length === 1 ? '' : 's'}, ${flowers} flower${flowers === 1 ? '' : 's'}${g.pond ? ' and a pond' : ''}`}>
    <defs>
      <linearGradient id=${gid + 's'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color=${sky.c[0]} /><stop offset="0.55" stop-color=${sky.c[1]} /><stop offset="1" stop-color=${sky.c[2]} /></linearGradient>
      <radialGradient id=${gid + 'sun'}><stop offset="0" stop-color=${night ? '#fffbe6' : '#fff6c9'} /><stop offset="0.35" stop-color=${night ? '#f5f0cf' : '#ffd96b'} stop-opacity=${night ? 0.5 : 0.9} /><stop offset="1" stop-color=${night ? '#c9d6ff' : '#ffd96b'} stop-opacity="0" /></radialGradient>
      ${lin('f', G.f)}${lin('m', G.m)}${lin('n', G.n)}
      <radialGradient id=${gid + 'leaf'} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color=${night ? '#3f7a63' : '#7fd88f'} /><stop offset="0.6" stop-color=${night ? '#275a45' : '#3fa85b'} /><stop offset="1" stop-color=${night ? '#173a2c' : '#26773f'} /></radialGradient>
      <mask id=${gid + 'moon'}><rect width=${W} height=${H} fill="#fff" /><circle cx="298" cy="30" r="10" fill="#000" /></mask>
      <radialGradient id=${gid + 'pond'} cx="0.4" cy="0.35" r="0.8"><stop offset="0" stop-color=${night ? '#5b7fc9' : '#9fe0ff'} /><stop offset="1" stop-color=${night ? '#24407a' : '#3f9fdc'} /></radialGradient>
    </defs>
    <rect width=${W} height=${H} fill=${u('s')} />
    <circle cx="292" cy=${sunY} r="42" fill=${u('sun')} />
    ${night
      ? html`<circle cx="292" cy="34" r="11" fill="#f7f3d6" mask=${u('moon')} />
        ${Array.from({ length: 22 }, (_, k) => html`<circle key=${'st' + k} class="g-star" cx=${r() * W} cy=${r() * 90} r=${0.5 + r() * 0.9} fill="#fff" opacity=${0.35 + r() * 0.55} style=${`animation-delay:${(r() * 4).toFixed(2)}s`} />`)}`
      : html`<circle cx="292" cy=${sunY} r="13" fill="#fff3c4" />`}
    ${cloud(60, 30, 0.9, 'a')}${cloud(200, 48, 0.65, 'b')}
    <path d=${hill(ground - 30, `60 ${ground - 58}`, `120 ${ground - 36}`, `190 ${ground - 46}`, `310 ${ground - 62}`, '', `360 ${ground - 40}`)} fill=${u('f')} />
    <path d=${hill(ground - 8, `70 ${ground - 34}`, `150 ${ground - 6}`, `220 ${ground - 18}`, `320 ${ground - 28}`, '', `360 ${ground - 14}`)} fill=${u('m')} />
    ${g.trees.map(tree)}
    <path d=${hill(ground + 6, `80 ${ground - 6}`, `170 ${ground + 14}`, `250 ${ground + 4}`, `340 ${ground - 2}`, '', `360 ${ground + 6}`)} fill=${u('n')} />
    ${g.pond && html`<g><ellipse cx="74" cy=${ground + 38} rx="40" ry="11" fill=${u('pond')} /><ellipse cx="74" cy=${ground + 38} rx="40" ry="11" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="1.2" />
      <ellipse cx="64" cy=${ground + 35} rx="14" ry="2.6" fill="#fff" opacity="0.45" /><ellipse cx="92" cy=${ground + 41} rx="6" ry="2.6" fill="#3fa85b" /></g>`}
    ${[0, 1, 2].map((k) => html`<g key=${'gr' + k} class=${`g-sway s${k}`}>${Array.from({ length: Math.ceil(grass / 3) }, (_, i) => blade(spots[((i * 3 + k) * 7) % spots.length]))}</g>`)}
    ${Array.from({ length: flowers }, (_, i) => flower(i))}
    ${!grow && html`<g class="g-flower"><path d=${`M180 ${ground + 28} q -1 -9 0 -16`} stroke="#5cc05a" stroke-width="2" fill="none" stroke-linecap="round" />
      <ellipse cx="174.5" cy=${ground + 14} rx="6" ry="3" fill="#6fd36a" transform=${`rotate(-28 174.5 ${ground + 14})`} /><ellipse cx="185.5" cy=${ground + 15} rx="6" ry="3" fill="#8ae07a" transform=${`rotate(28 185.5 ${ground + 15})`} /></g>`}
    ${g.days >= 14 && !night && html`<g class="g-fly"><path d=${BUTTERFLY} fill="#ffd36e" /></g><g class="g-fly two"><path d=${BUTTERFLY} fill="#ff9fcf" /></g>`}
    ${night && g.days >= 14 && Array.from({ length: 7 }, (_, k) => html`<circle key=${'ff' + k} class="g-firefly" cx=${20 + r() * (W - 40)} cy=${ground - 14 + r() * 44} r="1.7" fill="#fff6a0" style=${`animation-delay:${(r() * 3).toFixed(2)}s`} />`)}
    ${watered && Array.from({ length: 8 }, (_, k) => html`<path key=${'dr' + k} class="g-drop" d=${`M${20 + r() * (W - 40)} ${10 + r() * 60} q -3 5 0 7 q 3 -2 0 -7`} fill="#9fd8ff" style=${`animation-delay:${(r() * 1.5).toFixed(2)}s`} />`)}
  </svg>`;
}

const legend = (g) => [
  g.days ? `🌿 ${g.days} day${g.days === 1 ? '' : 's'} of growth` : '🌱 Just planted',
  `🌸 ${g.flowers} flower${g.flowers === 1 ? '' : 's'} = cravings beaten`,
  `🌳 ${g.trees.length} tree${g.trees.length === 1 ? '' : 's'} = milestones`,
  g.pond ? '💧 A pond, from £100 saved' : null,
].filter(Boolean);

/* ---------- your own garden (Profile) ---------- */
export function MyGarden({ s, waterers = [] }) {
  const g = gardenOf(s);
  const user = A.getSession()?.user || {};
  const shown = s.social?.showGarden !== false;
  return html`<button class="card garden-card tap" onClick=${() => openGarden(g, user.username, waterers)}>
    <${Garden} g=${g} seed=${user.username} watered=${waterers.length > 0} height=${150} />
    <div class="gc-foot"><b>Your garden <small class="gc-vis"><span class="vis">${shown ? Icon.eye() : Icon.lock()}${shown ? 'On your profile' : 'Hidden'}</span></small></b><span>${waterers.length ? `💧 Watered by ${waterers.slice(0, 2).join(' and ')}${waterers.length > 2 ? ` and ${waterers.length - 2} more` : ''}` : `${g.flowers} flower${g.flowers === 1 ? '' : 's'} · ${g.trees.length} tree${g.trees.length === 1 ? '' : 's'}`}</span></div>
  </button>`;
}
function openGarden(g, seed, waterers) {
  haptic();
  openSheet((close) => html`
    <${SheetBar} title="Your garden" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <div class="card garden-big"><${Garden} g=${g} seed=${seed} watered=${waterers.length > 0} height=${240} /></div>
      <ul class="garden-legend">${legend(g).map((x) => html`<li key=${x}>${x}</li>`)}</ul>
      <${ShowToggle} />
      <p class="muted center tiny">It grows every day you stay quit. A slip doesn’t take anything away. Buddies can water it from your profile 💧</p>
    </div>`, { tall: true });
}

// Show or hide the garden on your profile (it's on by default, for anyone who opens your profile)
function ShowToggle() {
  const [on, setOn] = useState(S.getState().social?.showGarden !== false);
  const set = (v) => { setOn(v); S.update((d) => { d.social = { ...d.social, showGarden: v }; }); toast(v ? 'Your garden is on your profile' : 'Garden hidden from your profile'); };
  return html`<div class="card list"><div class="row">
    <span class="row-ic" style="background:#30D158;color:#fff">${Icon.eye()}</span>
    <span class="row-main"><span class="row-title">Show on my profile</span><span class="row-sub">Anyone who opens your profile can see it, even if it’s private: flowers for cravings beaten, trees for milestones.</span></span>
    <${Toggle} on=${on} label="Show my garden on my profile" onChange=${set} />
  </div></div>`;
}

/* ---------- someone's garden (their profile) ---------- */
export function BuddyGarden({ g, person }) {
  const [sent, setSent] = useState(false);
  if (!g) return null;
  const water = async () => {
    if (sent) return;
    haptic(15); setSent(true);
    try { await A.cheer(person.username, 'water'); toast(`💧 You watered ${person.firstName}’s garden`); } catch (e) { toast(e.message); if (!e.queued) setSent(false); }
  };
  return html`<section class="group">
    <h2 class="group-h">${person.firstName}’s garden</h2>
    <div class="card garden-card">
      <${Garden} g=${g} seed=${person.username} watered=${sent} height=${150} />
      <div class="gc-foot"><span>${legend(g).slice(1, 3).join(' · ')}</span>
        ${person.relation?.buddy && html`<button class="btn btn-tinted sm" disabled=${sent} onClick=${water}>${sent ? '💧 Watered' : '💧 Water it'}</button>`}</div>
    </div>
  </section>`;
}
