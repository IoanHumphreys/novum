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
// The night garden (v141): a dark sky in Renu's colours. Stars fill the sky as your days go up, each milestone
// grows a glowing tree, each craving beaten with SOS a small glowing flower, £100 saved a still pond that holds
// the moon. Everything is drawn here (no artwork to licence).
const GLOW = ['#5AC8FA', '#7FA2FF', '#A26BFF', '#D07CFF', '#7CF0E0'];
const TREE = { 7: 0.62, 14: 0.7, 30: 0.8, 90: 0.92, 100: 1, 182: 1.1, 365: 1.25 };

export function Garden({ g, seed = 'novum', watered = false, height = 170 }) {
  const r = rng(seed);
  const W = 360, H = 180, ground = 132;
  const grow = g.days > 0;
  const stars = Math.min(90, 10 + Math.round(g.days * 0.8));
  const grass = Math.min(80, Math.round(g.days * 1.4));
  const flowers = Math.min(60, g.flowers);
  // Places on the ground, back to front so nearer things draw on top
  const spots = Array.from({ length: 160 }, () => ({ x: 10 + r() * (W - 20), y: ground + 6 + r() * (H - ground - 10) })).sort((a, b) => a.y - b.y);
  // Each garden's gradients get their own ids, so two on one screen don't borrow each other's
  const gid = `n${String(seed).replace(/\W/g, '')}${watered ? 'w' : ''}${grow ? 'd' : ''}`;
  const u = (id) => `url(#${gid}${id})`;
  const treeX = g.trees.map((_, i) => 40 + ((i + 0.5) / Math.max(1, g.trees.length)) * (W - 80) + (r() - 0.5) * 14);

  const tree = (d, i) => {
    const sc = TREE[d] || 1, x = treeX[i], base = ground + 2, h = 44 * sc, top = base - h;
    const tall = r() < 0.35;
    return html`<g key=${'t' + d} class="n-tree" style=${`animation-delay:${(i * 0.6).toFixed(1)}s`}>
      <path d=${`M${x} ${base} Q ${x - 1} ${base - h * 0.5} ${x} ${top + 6 * sc}`} stroke="#9fb4ff" stroke-opacity="0.55" stroke-width=${1.4 * sc} fill="none" stroke-linecap="round" />
      <g filter=${u('blur')} opacity="0.7">
        ${tall ? html`<ellipse cx=${x} cy=${top - 4 * sc} rx=${11 * sc} ry=${22 * sc} fill=${u('leaf')} />`
          : html`<circle cx=${x} cy=${top - 4 * sc} r=${17 * sc} fill=${u('leaf')} />`}
      </g>
      ${tall ? html`<ellipse cx=${x} cy=${top - 4 * sc} rx=${8 * sc} ry=${18 * sc} fill=${u('leaf')} opacity="0.9" />`
        : html`<circle cx=${x - 6 * sc} cy=${top} r=${9 * sc} fill=${u('leaf')} opacity="0.85" /><circle cx=${x + 6 * sc} cy=${top - 1 * sc} r=${10 * sc} fill=${u('leaf')} opacity="0.85" /><circle cx=${x} cy=${top - 9 * sc} r=${11 * sc} fill=${u('leaf')} opacity="0.9" />`}
      ${d >= 100 && [0, 1, 2, 3].map((k) => html`<circle key=${k} class="n-orb" cx=${x + (r() - 0.5) * 22 * sc} cy=${top - 6 * sc + (r() - 0.5) * 18 * sc} r="1.6" fill="#fff" style=${`animation-delay:${(r() * 3).toFixed(2)}s`} />`)}
    </g>`;
  };

  const strand = (p) => {
    const x = p.x + (r() - 0.5) * 6, hh = 5 + r() * 7, tip = x + (r() - 0.5) * 4;
    return html`<path d=${`M${x} ${p.y} Q ${x} ${p.y - hh * 0.6} ${tip} ${p.y - hh}`} stroke=${r() > 0.5 ? '#5AC8FA' : '#7CF0E0'} stroke-opacity=${0.25 + r() * 0.3} stroke-width="0.9" fill="none" stroke-linecap="round" />`;
  };

  const flower = (i) => {
    const p = spots[(i * 13 + 5) % spots.length], c = GLOW[Math.floor(r() * GLOW.length)], y = p.y - 7 - r() * 4;
    return html`<g key=${'f' + i} class="g-flower" style=${`animation-delay:${(i % 10) * 0.07}s`}>
      <path d=${`M${p.x} ${p.y} Q ${p.x + 1} ${(p.y + y) / 2} ${p.x} ${y}`} stroke="#7FA2FF" stroke-opacity="0.35" stroke-width="0.8" fill="none" />
      <circle cx=${p.x} cy=${y} r="4.2" fill=${c} opacity="0.28" filter=${u('blur')} />
      <circle class="n-bloom" cx=${p.x} cy=${y} r="1.7" fill=${c} style=${`animation-delay:${(r() * 4).toFixed(2)}s`} />
    </g>`;
  };

  return html`<svg class=${`garden night-garden ${watered ? 'watered' : ''}`} viewBox=${`0 0 ${W} ${H}`} width="100%" height=${height} preserveAspectRatio="xMidYMid slice" role="img"
    aria-label=${`A night garden with ${g.trees.length} tree${g.trees.length === 1 ? '' : 's'}, ${flowers} flower${flowers === 1 ? '' : 's'}${g.pond ? ' and a pond' : ''}`}>
    <defs>
      <linearGradient id=${gid + 's'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050816" /><stop offset="0.6" stop-color="#0c1430" /><stop offset="1" stop-color="#151a3d" /></linearGradient>
      <radialGradient id=${gid + 'a1'}><stop offset="0" stop-color="#3B9BFF" stop-opacity="0.45" /><stop offset="1" stop-color="#3B9BFF" stop-opacity="0" /></radialGradient>
      <radialGradient id=${gid + 'a2'}><stop offset="0" stop-color="#A26BFF" stop-opacity="0.4" /><stop offset="1" stop-color="#A26BFF" stop-opacity="0" /></radialGradient>
      <radialGradient id=${gid + 'moonglow'}><stop offset="0" stop-color="#dfe6ff" stop-opacity="0.55" /><stop offset="1" stop-color="#dfe6ff" stop-opacity="0" /></radialGradient>
      <linearGradient id=${gid + 'hill'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2250" /><stop offset="1" stop-color="#070a1a" /></linearGradient>
      <linearGradient id=${gid + 'rim'} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5AC8FA" stop-opacity="0.1" /><stop offset="0.5" stop-color="#A26BFF" stop-opacity="0.7" /><stop offset="1" stop-color="#5AC8FA" stop-opacity="0.1" /></linearGradient>
      <radialGradient id=${gid + 'leaf'} cx="0.4" cy="0.35" r="0.75"><stop offset="0" stop-color="#bfe9ff" /><stop offset="0.45" stop-color="#6aa8ff" /><stop offset="1" stop-color="#8a5cff" /></radialGradient>
      <radialGradient id=${gid + 'pond'} cx="0.5" cy="0.4" r="0.7"><stop offset="0" stop-color="#3b4f9e" /><stop offset="1" stop-color="#0f1638" /></radialGradient>
      <filter id=${gid + 'blur'} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
      <filter id=${gid + 'soft'} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
      <mask id=${gid + 'moon'}><rect width=${W} height=${H} fill="#fff" /><circle cx="300" cy="30" r="10" fill="#000" /></mask>
    </defs>
    <rect width=${W} height=${H} fill=${u('s')} />
    <g class="n-aurora" filter=${u('soft')}><ellipse cx="90" cy="60" rx="110" ry="40" fill=${u('a1')} /><ellipse cx="250" cy="80" rx="120" ry="44" fill=${u('a2')} /></g>
    ${Array.from({ length: stars }, (_, k) => html`<circle key=${'st' + k} class="g-star" cx=${r() * W} cy=${r() * (ground - 30)} r=${0.4 + r() * 0.9} fill="#fff" opacity=${0.3 + r() * 0.6} style=${`animation-delay:${(r() * 4).toFixed(2)}s`} />`)}
    <circle cx="294" cy="34" r="34" fill=${u('moonglow')} />
    <circle cx="294" cy="34" r="11" fill="#eef1ff" mask=${u('moon')} />
    <path d=${`M0 ${ground - 16} C 70 ${ground - 34} 130 ${ground - 6} 200 ${ground - 18} S 320 ${ground - 30} 360 ${ground - 14} V ${H} H 0 Z`} fill=${u('hill')} opacity="0.8" />
    ${g.trees.map(tree)}
    <path d=${`M0 ${ground} C 80 ${ground - 10} 170 ${ground + 8} 250 ${ground - 2} S 340 ${ground - 6} 360 ${ground} V ${H} H 0 Z`} fill="#070a1a" />
    <path d=${`M0 ${ground} C 80 ${ground - 10} 170 ${ground + 8} 250 ${ground - 2} S 340 ${ground - 6} 360 ${ground}`} stroke=${u('rim')} stroke-width="1.2" fill="none" />
    ${g.pond && html`<g><ellipse cx="80" cy=${ground + 26} rx="44" ry="9" fill=${u('pond')} /><ellipse cx="80" cy=${ground + 26} rx="44" ry="9" fill="none" stroke="#9fb4ff" stroke-opacity="0.35" stroke-width="0.8" />
      <ellipse cx="92" cy=${ground + 25} rx="5" ry="1.6" fill="#eef1ff" opacity="0.6" /></g>`}
    <g class="g-sway s0">${Array.from({ length: grass }, (_, i) => strand(spots[(i * 7) % spots.length]))}</g>
    ${Array.from({ length: flowers }, (_, i) => flower(i))}
    ${!grow && html`<g class="g-flower"><path d=${`M180 ${ground + 22} q -1 -8 0 -14`} stroke="#7CF0E0" stroke-width="1.4" fill="none" stroke-linecap="round" />
      <circle cx="180" cy=${ground + 7} r="5" fill="#7CF0E0" opacity="0.3" filter=${u('blur')} /><circle cx="180" cy=${ground + 7} r="2" fill="#bff7ef" /></g>`}
    ${g.days >= 14 && Array.from({ length: 6 }, (_, k) => html`<circle key=${'ff' + k} class="g-firefly" cx=${20 + r() * (W - 40)} cy=${ground - 30 + r() * 40} r="1.4" fill="#cfe0ff" style=${`animation-delay:${(r() * 3).toFixed(2)}s`} />`)}
    ${watered && Array.from({ length: 8 }, (_, k) => html`<path key=${'dr' + k} class="g-drop" d=${`M${20 + r() * (W - 40)} ${10 + r() * 60} q -3 5 0 7 q 3 -2 0 -7`} fill="#9fd8ff" style=${`animation-delay:${(r() * 1.5).toFixed(2)}s`} />`)}
  </svg>`;
}

const legend = (g) => [
  g.days ? `${g.days} day${g.days === 1 ? '' : 's'} of growth: the stars` : 'Just planted',
  `${g.flowers} flower${g.flowers === 1 ? '' : 's'}: cravings beaten`,
  `${g.trees.length} tree${g.trees.length === 1 ? '' : 's'}: milestones`,
  g.pond ? 'A pond, from £100 saved' : null,
].filter(Boolean);

/* ---------- your own garden (Profile) ---------- */
export function MyGarden({ s, waterers = [] }) {
  const g = gardenOf(s);
  const user = A.getSession()?.user || {};
  const shown = s.social?.showGarden !== false;
  return html`<button class="card garden-card tap" onClick=${() => openGarden(g, user.username, waterers)}>
    <${Garden} g=${g} seed=${user.username} watered=${waterers.length > 0} height=${150} />
    <div class="gc-foot"><b>Your garden <small class="gc-vis"><span class="vis">${shown ? Icon.eye() : Icon.lock()}${shown ? 'On your profile' : 'Hidden'}</span></small></b><span>${waterers.length ? `Watered by ${waterers.slice(0, 2).join(' and ')}${waterers.length > 2 ? ` and ${waterers.length - 2} more` : ''}` : `${g.flowers} flower${g.flowers === 1 ? '' : 's'} · ${g.trees.length} tree${g.trees.length === 1 ? '' : 's'}`}</span></div>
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
      <p class="muted center tiny">It grows every day you stay quit. A slip doesn’t take anything away. Buddies can water it from your profile.</p>
    </div>`, { tall: true });
}

// Show or hide the garden on your profile (it's on by default, for anyone who opens your profile)
function ShowToggle() {
  const [on, setOn] = useState(S.getState().social?.showGarden !== false);
  const set = (v) => { setOn(v); S.update((d) => { d.social = { ...d.social, showGarden: v }; }); toast(v ? 'Your garden is on your profile' : 'Garden hidden from your profile'); };
  return html`<div class="card list"><div class="row">
    <span class="row-ic ai-ic">${Icon.eye()}</span>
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
    try { await A.cheer(person.username, 'water'); toast(`You watered ${person.firstName}’s garden`); } catch (e) { toast(e.message); if (!e.queued) setSent(false); }
  };
  return html`<section class="group">
    <h2 class="group-h">${person.firstName}’s garden</h2>
    <div class="card garden-card">
      <${Garden} g=${g} seed=${person.username} watered=${sent} height=${150} />
      <div class="gc-foot"><span>${legend(g).slice(1, 3).join(' · ')}</span>
        ${person.relation?.buddy && html`<button class="btn sm gc-water" disabled=${sent} onClick=${water}>${Icon.droplet()} ${sent ? 'Watered' : 'Water It'}</button>`}</div>
    </div>
  </section>`;
}
