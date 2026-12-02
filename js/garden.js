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
// Growth rings (v144), in the AI-native look: like the rings inside a tree. Each milestone reached is a glowing ring,
// the outer ring fills as you head for the next milestone, each craving beaten with SOS is a small light orbiting
// the rings, and £100 saved lights the centre. Your days sit in the middle. Everything is drawn here.
const LIGHTS = ['#5AC8FA', '#7FA2FF', '#A26BFF', '#C58BFF', '#7CF0E0'];

export function Garden({ g, seed = 'novum', watered = false, height = 170 }) {
  const r = rng(seed);
  const W = 360, H = 180, cx = 180, cy = 90;
  const grow = g.days > 0;
  const rings = g.trees.length;
  const next = MILESTONES.find((m) => m.days > g.days && m.days >= 7);
  const prev = [...MILESTONES].reverse().find((m) => m.days <= g.days && m.days >= 7);
  const span = next ? next.days - (prev ? prev.days : 0) : 1;
  const prog = next ? Math.min(1, Math.max(0.02, (g.days - (prev ? prev.days : 0)) / span)) : 1;
  const R0 = 30, STEP = Math.min(9, 46 / Math.max(1, rings + 1));
  const rOf = (k) => R0 + k * STEP;
  const outer = rOf(rings);
  const lights = Math.min(60, g.flowers);
  const gid = `r${String(seed).replace(/\W/g, '')}${watered ? 'w' : ''}`;
  const u = (id) => `url(#${gid}${id})`;
  const circ = 2 * Math.PI * outer;
  return html`<svg class=${`garden rings-garden ${watered ? 'watered' : ''}`} viewBox=${`0 0 ${W} ${H}`} width="100%" height=${height} preserveAspectRatio="xMidYMid meet" role="img"
    aria-label=${`Your growth rings: ${g.days} day${g.days === 1 ? '' : 's'}, ${rings} milestone ring${rings === 1 ? '' : 's'}, ${lights} light${lights === 1 ? '' : 's'} for cravings beaten${g.pond ? ', and the centre lit for £100 saved' : ''}`}>
    <defs>
      <linearGradient id=${gid + 'ring'} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5AC8FA" /><stop offset="1" stop-color="#A26BFF" /></linearGradient>
      <radialGradient id=${gid + 'core'}><stop offset="0" stop-color=${g.pond ? '#7FA2FF' : '#3B9BFF'} stop-opacity=${g.pond ? 0.55 : 0.22} /><stop offset="1" stop-color="#3B9BFF" stop-opacity="0" /></radialGradient>
      <filter id=${gid + 'glow'} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4" /></filter>
    </defs>
    <circle cx=${cx} cy=${cy} r=${R0 + 4} fill=${u('core')} />
    ${Array.from({ length: rings }, (_, k) => html`<g key=${'rg' + k}>
      <circle cx=${cx} cy=${cy} r=${rOf(k)} fill="none" stroke=${u('ring')} stroke-width="2.2" opacity="0.35" filter=${u('glow')} />
      <circle class="rg-ring" cx=${cx} cy=${cy} r=${rOf(k)} fill="none" stroke=${u('ring')} stroke-width="1.4" opacity=${0.45 + 0.5 * ((k + 1) / Math.max(1, rings))} style=${`animation-delay:${(k * 0.12).toFixed(2)}s`} />
    </g>`)}
    ${next && html`<circle cx=${cx} cy=${cy} r=${outer} fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="2" />
      <circle class="rg-next" cx=${cx} cy=${cy} r=${outer} fill="none" stroke=${u('ring')} stroke-width="2.4" stroke-linecap="round"
        stroke-dasharray=${`${(circ * prog).toFixed(1)} ${circ.toFixed(1)}`} transform=${`rotate(-90 ${cx} ${cy})`} />`}
    <g class="rg-orbit">${Array.from({ length: lights }, (_, k) => {
      const rr = rOf(Math.floor(r() * (rings + 1))) + (r() - 0.5) * 3, a = r() * Math.PI * 2, c = LIGHTS[Math.floor(r() * LIGHTS.length)];
      return html`<circle key=${'l' + k} class="rg-light" cx=${(cx + Math.cos(a) * rr).toFixed(1)} cy=${(cy + Math.sin(a) * rr).toFixed(1)} r=${1.1 + r() * 0.9} fill=${c} style=${`animation-delay:${(r() * 4).toFixed(2)}s`} />`;
    })}</g>
    <text x=${cx} y=${cy + 2} text-anchor="middle" class="rg-days">${grow ? g.days : '0'}</text>
    <text x=${cx} y=${cy + 15} text-anchor="middle" class="rg-unit">${g.days === 1 ? 'day' : 'days'}</text>
    ${next && html`<text x=${cx} y=${H - 6} text-anchor="middle" class="rg-next-t">${next.days - g.days} ${next.days - g.days === 1 ? 'day' : 'days'} to ${next.label}</text>`}
    ${watered && html`<circle class="rg-ripple" cx=${cx} cy=${cy} r=${outer} fill="none" stroke="#9fd8ff" stroke-width="1.5" />`}
  </svg>`;
}

const legend = (g) => [
  g.days ? `${g.days} day${g.days === 1 ? '' : 's'}: in the middle, and the outer ring filling to your next milestone` : 'Just planted: day one starts the first ring',
  `${g.trees.length} ring${g.trees.length === 1 ? '' : 's'}: milestones reached`,
  `${g.flowers} light${g.flowers === 1 ? '' : 's'}: cravings beaten`,
  g.pond ? 'A lit centre: £100 saved' : null,
].filter(Boolean);

/* ---------- your own garden (Profile) ---------- */
export function MyGarden({ s, waterers = [] }) {
  const g = gardenOf(s);
  const user = A.getSession()?.user || {};
  const shown = s.social?.showGarden !== false;
  return html`<button class="card ai-card garden-card tap" onClick=${() => openGarden(g, user.username, waterers)}>
    <${Garden} g=${g} seed=${user.username} watered=${waterers.length > 0} height=${150} />
    <div class="gc-foot"><b>Your garden <small class="gc-vis"><span class="vis">${shown ? Icon.eye() : Icon.lock()}${shown ? 'On your profile' : 'Hidden'}</span></small></b><span>${waterers.length ? `Watered by ${waterers.slice(0, 2).join(' and ')}${waterers.length > 2 ? ` and ${waterers.length - 2} more` : ''}` : `${g.trees.length} ring${g.trees.length === 1 ? '' : 's'} · ${g.flowers} light${g.flowers === 1 ? '' : 's'}`}</span></div>
  </button>`;
}
function openGarden(g, seed, waterers) {
  haptic();
  openSheet((close) => html`
    <${SheetBar} title="Your garden" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <div class="card ai-card garden-big"><${Garden} g=${g} seed=${seed} watered=${waterers.length > 0} height=${240} /></div>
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
    <span class="row-main"><span class="row-title">Show on my profile</span><span class="row-sub">Anyone who opens your profile can see it, even if it’s private: lights for cravings beaten, rings for milestones.</span></span>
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
    <div class="card ai-card garden-card">
      <${Garden} g=${g} seed=${person.username} watered=${sent} height=${150} />
      <div class="gc-foot"><span>${legend(g).slice(1, 3).join(' · ')}</span>
        ${person.relation?.buddy && html`<button class="btn sm gc-water" disabled=${sent} onClick=${water}>${Icon.droplet()} ${sent ? 'Watered' : 'Water It'}</button>`}</div>
    </div>
  </section>`;
}
