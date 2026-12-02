// Buddy challenges (v158): stay quit together for 7, 14 or 30 days. Each of you ticks the days you stayed quit;
// the other gets a cheer. The Home card shows invites to answer, challenges going on (both progress bars and a
// tick for today) and ones you finished this week. Started from a buddy's profile.
import { useState, useEffect } from '../vendor/preact-htm.js';
import * as S from './store.js';
import * as A from './api.js';
import { html, haptic, toast, openSheet, SheetBar } from './ui.js';
import { lineIcon } from './goal-icons.js';
import { confirmSheet } from './shared.js';

/* ---------- the list, shared by everything that shows it ---------- */
let list = null, loading = null;
const subs = new Set();
const emit = () => subs.forEach((f) => f(list));
export function refreshChallenges() {
  if (!A.getSession()) return Promise.resolve(null);
  loading ||= A.call('GET', '/challenges').then((r) => { list = r.challenges || []; emit(); return list; }).catch(() => list).finally(() => { loading = null; });
  return loading;
}
export function useChallenges() {
  const [l, setL] = useState(list);
  useEffect(() => { subs.add(setL); if (list === null) refreshChallenges(); return () => subs.delete(setL); }, []);
  return l || [];
}
// How urgent the card is for Home's "For you today": an invite to answer, then today not yet ticked
export function challengeScore(l) {
  const today = S.dayKey();
  if (l.some((c) => c.status === 'pending' && !c.startedByMe)) return 98;
  if (l.some((c) => c.status === 'active' && !c.myDays.includes(today))) return 95;
  return l.length ? 55 : 0;
}

const act = async (fn, okMsg) => { try { await fn(); if (okMsg) toast(okMsg); } catch (e) { toast(e.message || 'Couldn’t do that. Try again.'); } await refreshChallenges(); };

/* ---------- start one (from a buddy's profile) ---------- */
export function openStartChallenge(person) {
  openSheet((close) => html`<${Start} person=${person} close=${close} />`);
}
function Start({ person, close }) {
  const [busy, setBusy] = useState(0);
  const start = async (days) => {
    if (busy) return;
    haptic(12); setBusy(days);
    try { await A.call('POST', '/challenges', { username: person.username, days }); toast(`Challenge sent to ${person.firstName}`); close(); refreshChallenges(); }
    catch (e) { toast(e.message || 'Couldn’t send it. Try again.'); setBusy(0); }
  };
  return html`
    <${SheetBar} title="Stay quit together" right=${html`<button class="link b" onClick=${close}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Challenge ${person.firstName} to stay quit with you. You each tick the days you make it, and the other gets a cheer.</p>
      <div class="ch-lengths">${[7, 14, 30].map((d) => html`<button key=${d} class="ch-len" disabled=${!!busy} onClick=${() => start(d)}>
        <b>${d}</b><span>days</span>${busy === d && html`<small>Sending…</small>`}</button>`)}</div>
    </div>`;
}

/* ---------- the Home card ---------- */
function Bar({ label, n, of }) {
  return html`<div class="ch-bar"><span class="ch-who">${label}</span><span class="ch-track"><i style=${`width:${Math.min(100, (n / of) * 100)}%`}></i></span><b>${n}/${of}</b></div>`;
}
export function ChallengesCard() {
  const l = useChallenges();
  const today = S.dayKey();
  if (!l.length) return null;
  return html`<section class="group">
    <h2 class="group-h">Challenges</h2>
    <div class="ch-list">${l.map((c) => {
      const name = c.them.firstName;
      if (c.status === 'pending' && !c.startedByMe) return html`<div class="card pad ch" key=${c.id}>
        <div class="ch-head">${lineIcon('star')}<b>${name} challenged you</b></div>
        <p class="ch-sub">Stay quit together for ${c.days} days. You each tick the days you make it.</p>
        <div class="ch-btns"><button class="btn sm ch-main" onClick=${() => { haptic(12); act(() => A.call('POST', '/challenges/respond', { id: c.id, accept: true }), 'Challenge on. Day one starts now'); }}>Accept</button>
          <button class="btn sm ch-quiet" onClick=${() => act(() => A.call('POST', '/challenges/respond', { id: c.id, accept: false }))}>Not Now</button></div>
      </div>`;
      if (c.status === 'pending') return html`<div class="card pad ch" key=${c.id}>
        <div class="ch-head">${lineIcon('ui:clock')}<b>Waiting for ${name}</b></div>
        <p class="ch-sub">You challenged ${name} to ${c.days} days together.</p>
        <button class="fx-discard" onClick=${() => act(() => A.call('POST', '/challenges/end', { id: c.id }))}>Cancel Challenge</button>
      </div>`;
      if (c.status === 'done') return html`<div class="card pad ch done" key=${c.id}>
        <div class="ch-head">${lineIcon('trophy')}<b>You and ${name} did it</b></div>
        <p class="ch-sub">${c.days} days, stayed quit together.</p>
      </div>`;
      const ticked = c.myDays.includes(today);
      const end = () => confirmSheet({ title: 'End this challenge?', text: `It stops for both of you. You can start a new one with ${name} any time.`, confirm: 'End Challenge', onConfirm: () => act(() => A.call('POST', '/challenges/end', { id: c.id })) });
      return html`<div class="card pad ch" key=${c.id}>
        <div class="ch-head">${lineIcon('users')}<b>You and ${name}</b><span>${c.days}-day challenge</span></div>
        <${Bar} label="You" n=${c.myDays.length} of=${c.days} />
        <${Bar} label=${name} n=${c.theirDays.length} of=${c.days} />
        ${ticked ? html`<p class="ch-done">${lineIcon('ui:check')} You’ve ticked today</p>`
          : html`<button class="btn block ch-main" onClick=${() => { haptic(20); act(() => A.call('POST', '/challenges/tick', { id: c.id, day: today }), `${name} will get a cheer`); }}>I Stayed Quit Today</button>`}
        <button class="fx-discard" onClick=${end}>End Challenge</button>
      </div>`;
    })}</div>
  </section>`;
}
