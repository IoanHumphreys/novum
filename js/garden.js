// Your next milestone (v146; it was a garden, then growth rings): one plain card with how long until your next
// milestone, a slim bar filling towards it, and how many cravings you've beaten and milestones you've reached.
// The numbers (gardenOf, the name kept from the garden days) are shared with buddies on your profile, where they
// can send you a cheer. A slip doesn't take anything away (it uses your best run and lifetime totals).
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

// Where you are between milestones: the next one, how many days to go, and how far along the bar is (0-1)
function nextOf(days) {
  const next = MILESTONES.find((m) => m.days > days);
  const prev = [...MILESTONES].reverse().find((m) => m.days <= days);
  if (!next) return { next: null, left: 0, prog: 1 };
  const from = prev ? prev.days : 0;
  return { next, left: next.days - days, prog: Math.min(1, Math.max(0.03, (days - from) / (next.days - from))) };
}
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

function Journey({ g }) {
  const { next, left, prog } = nextOf(g.days);
  return html`<div class="jr">
    <div class="jr-top"><b>${next ? `Next: ${next.label}` : 'Every milestone reached'}</b><span>${next ? `in ${plural(left, 'day')}` : `${g.days} days`}</span></div>
    <div class="jr-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(prog * 100)}><i style=${`width:${(prog * 100).toFixed(1)}%`}></i></div>
    <div class="jr-sub">${plural(g.flowers, 'craving')} beaten · ${plural(g.trees.length, 'milestone')} reached${g.pond ? ' · £100+ saved' : ''}</div>
  </div>`;
}

/* ---------- your own card (Profile) ---------- */
export function MyGarden({ s }) {
  const g = gardenOf(s);
  const shown = s.social?.showGarden !== false;
  return html`<button class="card ai-card jr-card tap" onClick=${openJourney}>
    <div class="jr-head"><span class="row-ic ai-ic jr-ic">${Icon.medal()}</span><span class="jr-t"><b>Your journey</b>
      <small class="gc-vis"><span class="vis">${shown ? Icon.eye() : Icon.lock()}${shown ? 'On your profile' : 'Hidden'}</span></small></span><span class="row-chev">${Icon.chevron()}</span></div>
    <${Journey} g=${g} />
  </button>`;
}
function openJourney() {
  haptic();
  openSheet((close) => html`
    <${SheetBar} title="Your journey" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted sheet-intro">Your next milestone and how close you are, with the cravings you’ve beaten and the milestones you’ve reached. A slip doesn’t take anything away.</p>
      <${ShowToggle} />
    </div>`, { tall: true });
}

// Show or hide it on your profile (on by default, for anyone who opens your profile)
function ShowToggle() {
  const [on, setOn] = useState(S.getState().social?.showGarden !== false);
  const set = (v) => { setOn(v); S.update((d) => { d.social = { ...d.social, showGarden: v }; }); toast(v ? 'Your journey is on your profile' : 'Journey hidden from your profile'); };
  return html`<div class="card list"><div class="row">
    <span class="row-ic ai-ic">${Icon.eye()}</span>
    <span class="row-main"><span class="row-title">Show on my profile</span><span class="row-sub">Anyone who opens your profile can see it, even if it’s private: your next milestone, cravings beaten and milestones reached.</span></span>
    <${Toggle} on=${on} label="Show my journey on my profile" onChange=${set} />
  </div></div>`;
}

/* ---------- someone else's (their profile): buddies can send a cheer ---------- */
export function BuddyGarden({ g, person }) {
  const [sent, setSent] = useState(false);
  if (!g) return null;
  const cheer = async () => {
    if (sent) return;
    haptic(15); setSent(true);
    try { await A.cheer(person.username, 'keepgoing'); toast(`You cheered ${person.firstName} on`); } catch (e) { toast(e.message); if (!e.queued) setSent(false); }
  };
  return html`<section class="group">
    <h2 class="group-h">${person.firstName}’s journey</h2>
    <div class="card ai-card jr-card">
      <${Journey} g=${g} />
      ${person.relation?.buddy && html`<button class="btn sm gc-water jr-cheer" disabled=${sent} onClick=${cheer}>${Icon.heart()} ${sent ? 'Cheered' : 'Cheer'}</button>`}
    </div>
  </section>`;
}
