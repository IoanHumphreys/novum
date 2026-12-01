// Bot: Renuvia's AI coach (prototype). A chat with an avatar and status at the top, reactions both ways,
// and a help card when it isn't sure or someone needs real support. Replies come from the server
// (POST /bot/chat → Claude). The chat is kept in your own data (s.bot.chat), the server keeps nothing.
import { useState, useEffect, useLayoutEffect, useRef } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import * as A from '../api.js';
import { html, haptic, Icon, openSheet, SheetBar, Group, Row, Field, Toggle, toast } from '../ui.js';
import { MOODS } from '../content.js';
import { confirmSheet } from '../shared.js';
import { openSos } from '../sos.js';
import { openEvent } from '../plans.js';
import { canListen, canSpeak, listen, speaker, unlockSpeech, keepAwake, isGoodbye, chime, say, voiceInfo } from '../voice.js';
import { talkBreathingOnce } from '../sos.js';
// Craving mode loads the first time it's opened
const openCravingMode = () => import('./craving.js').then((m) => m.openCravingMode()).catch(() => toast('Couldn’t open craving mode. Check your connection.'));

const KEEP = 80;          // messages saved on the phone
const SEND = 20;          // recent messages sent with each question
const MAX_LEN = 1500;

// Avatar presets: a soft glowing orb with a simple face. Placeholder art until Renuvia's own character is ready.
export const LOOKS = [
  { id: 'blue', name: 'Blue', a: '#5AC8FA', b: '#3B9BFF', c: '#1F4FD8' },
  { id: 'mint', name: 'Mint', a: '#7CF2C8', b: '#30D158', c: '#0E8A5F' },
  { id: 'sunset', name: 'Sunset', a: '#FFD27A', b: '#FF9F0A', c: '#E0533D' },
  { id: 'violet', name: 'Violet', a: '#D7B2FF', b: '#A26BFF', c: '#5B33D6' },
  { id: 'rose', name: 'Rose', a: '#FFB3C7', b: '#FF6B95', c: '#C23A6B' },
  { id: 'moon', name: 'Moon', a: '#F2F5FA', b: '#AEB8CC', c: '#5D6880' },
];
export const BGS = [
  { id: 'night', name: 'Night', top: '#0d1a33', bottom: '#04060b' },
  { id: 'ocean', name: 'Ocean', top: '#06303f', bottom: '#03080d' },
  { id: 'forest', name: 'Forest', top: '#0b2a1c', bottom: '#030805' },
  { id: 'plum', name: 'Plum', top: '#2a1238', bottom: '#07040b' },
  { id: 'ember', name: 'Ember', top: '#36170c', bottom: '#0a0504' },
  { id: 'graphite', name: 'Graphite', top: '#1c1f26', bottom: '#050506' },
];
const lookOf = (id) => LOOKS.find((l) => l.id === id) || LOOKS[0];
const bgOf = (id) => BGS.find((b) => b.id === id) || BGS[0];
const MY_REACTIONS = ['❤️', '👍', '😂', '🙌', '🔥', '🤔'];

// alive: the face moves on its own (blinks, glances left and right). Thinking: eyes look up to the side and the
// smile becomes a small "o", wherever the avatar is shown.
export function BotAvatar({ look, size = 72, thinking = false, alive = false }) {
  const l = lookOf(look);
  return html`<span class="bot-av ${thinking ? 'thinking' : ''} ${alive ? 'alive' : ''}" style=${`--a:${l.a};--b:${l.b};--c:${l.c};--size:${size}px`} aria-hidden="true">
    <svg viewBox="0 0 40 40">
      <g class="bv-eyes"><ellipse class="bv-eye" cx="14.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /><ellipse class="bv-eye" cx="25.5" cy="18" rx="2.4" ry="3.2" fill="#0b1020" /></g>
      <path class="bv-smile" d="M14.5 25.5q5.5 4.5 11 0" stroke="#0b1020" stroke-width="2.2" fill="none" stroke-linecap="round" />
      <ellipse class="bv-o" cx="20" cy="27" rx="2" ry="2.3" fill="#0b1020" />
    </svg>
  </span>`;
}

/* ---------- what Bot knows about you ---------- */
const DAY = 864e5;
// What they actually lifted, so Renu can suggest real progress ("add 2.5 kg to your bench"): the last three workouts
// with their working sets, and the best set for the exercises they do most. Needs the fitness code (fit).
function workoutDetail(s, fit, now) {
  const done = fit.history(s).filter((w) => w.end);
  if (!done.length) return [];
  const lines = ['Their last workouts (newest first, working sets as kg × reps):'];
  for (const w of done.slice(0, 3)) {
    const ago = Math.floor((now - new Date(w.end).getTime()) / DAY);
    const ex = w.ex.slice(0, 8).map((e) => {
      const x = fit.exById(e.x, s);
      const sets = e.sets.filter((z) => z.d && !z.w);
      return sets.length ? `${x.n} ${sets.slice(0, 5).map((z) => fit.setText(z, x.t)).join(', ')}` : '';
    }).filter(Boolean);
    if (ex.length) lines.push(`- ${w.name || 'Workout'}, ${ago === 0 ? 'today' : ago === 1 ? 'yesterday' : `${ago} days ago`}: ${ex.join('; ')}`);
  }
  const count = {};
  for (const w of done.slice(0, 30)) for (const e of w.ex) count[e.x] = (count[e.x] || 0) + 1;
  const bests = Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([id]) => {
    const b = fit.bestSet(s, id);
    const x = fit.exById(id, s);
    return b ? `${x.n} ${fit.setText(b.set, x.t)}` : '';
  }).filter(Boolean);
  if (bests.length) lines.push(`Best sets ever: ${bests.join('; ')}`);
  return lines.length > 1 ? lines : [];
}
export function contextFor(s, now = Date.now(), fit = null) {
  const lines = [];
  const age = S.ageOf(s.profile);
  if (age) lines.push(`Age: ${age}`);
  for (const q of s.quits) {
    const days = Math.floor(S.quitElapsed(q, now) / DAY);
    const best = Math.floor(S.bestRun(q, now) / DAY);
    const saved = S.lifetimeSaved(q, now);
    lines.push(`Quitting ${q.label}: ${days} days free now (best run ${best} days, ${q.resets?.length || 0} restarts)${saved >= 1 ? `, about ${S.money(saved, 0)} saved` : ''}`);
  }
  if (!s.quits.length) lines.push('Not quitting anything in Renuvia (here for fitness and habits).');
  const week = s.cravings.filter((c) => now - c.t < 7 * DAY);
  if (week.length) {
    const tally = {};
    week.forEach((c) => (c.triggers || []).forEach((t) => { tally[t] = (tally[t] || 0) + 1; }));
    const top = Object.entries(tally).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([t]) => t);
    lines.push(`Cravings in the last 7 days: ${week.length}, ${week.filter((c) => c.beaten).length} beaten${top.length ? `; common triggers: ${top.join(', ')}` : ''}`);
  }
  const days = [...Array(7)].map((_, i) => S.dayKey(new Date(now - i * DAY)));
  const cis = days.map((k) => s.checkins[k]).filter((c) => c?.mood);
  if (cis.length) {
    const moods = cis.map((c) => MOODS[c.mood - 1]?.l).filter(Boolean);
    const sleeps = cis.map((c) => c.sleep).filter(Boolean);
    lines.push(`Check-ins in the last 7 days: ${cis.length}; moods (newest first): ${moods.join(', ')}${sleeps.length ? `; average sleep ${(sleeps.reduce((a, b) => a + b, 0) / sleeps.length).toFixed(1)} out of 5` : ''}`);
    if (!s.checkins[S.dayKey(new Date(now))]?.mood) lines.push('Hasn’t checked in today yet.');
  }
  const wos = (s.fitness?.workouts || []).filter((w) => w.end && now - new Date(w.end).getTime() < 28 * DAY);
  if (wos.length) {
    const last = wos.reduce((a, b) => (new Date(a.end) > new Date(b.end) ? a : b));
    const ago = Math.floor((now - new Date(last.end).getTime()) / DAY);
    lines.push(`Workouts in the last 4 weeks: ${wos.length}; last one "${last.name || 'Workout'}" ${ago === 0 ? 'today' : ago === 1 ? 'yesterday' : `${ago} days ago`}`);
  } else if (s.fitness?.workouts?.length) lines.push('No workouts logged in the last 4 weeks.');
  if (fit) lines.push(...workoutDetail(s, fit, now));
  if (s.fitness?.routines?.length) lines.push(`Saved routines: ${s.fitness.routines.slice(0, 10).map((r) => r.name).join(', ')}`);
  const goals = (s.goals || []).filter((g) => !S.isGoalDone(g, s)).slice(0, 5);
  if (goals.length) lines.push(`Goals: ${goals.map((g) => g.name).join('; ')}`);
  if (s.reasons?.length) lines.push(`Their reasons for quitting: ${s.reasons.slice(0, 5).map((r) => (typeof r === 'string' ? r : r.text)).filter(Boolean).join('; ')}`);
  const soon = (s.events || []).filter((e) => !e.outcome && e.date >= S.dayKey(new Date(now))).slice(0, 2);
  if (soon.length) lines.push(`Tough days coming up: ${soon.map((e) => `${e.title} on ${S.fmtDate(e.date, { day: 'numeric', month: 'short' })}`).join('; ')}`);
  return lines.join('\n').slice(0, 4500);
}

/* ---------- sending ---------- */
let busy = false;
// voice: said aloud (Renu is told, so it keeps the reply short enough to listen to)
async function send(text, onState, voice = false) {
  const t = text.trim().slice(0, MAX_LEN);
  if (!t || busy) return;
  busy = true; onState({ thinking: true, error: '' });
  const id = S.uid();
  S.update((d) => { d.bot.chat.push({ id, role: 'me', text: t, t: Date.now(), ...(voice ? { voice: true } : {}) }); d.bot.chat = d.bot.chat.slice(-KEEP); });
  await askAgain(id, onState);
}
// Saving tokens: Renu keeps its own short summary of the chat (s.bot.summary: { text, upto: id of the last message
// it covers}), and only the messages after that are sent. When ROLL_AT of them have piled up, Renu is asked to fold
// all but the newest KEEP_AFTER into the summary. In between, the start of every request is the same as the last
// one, so the server reads it from the API's cache.
const ROLL_AT = 14;
const KEEP_AFTER = 6;
// When the notes Renu picked up from chats fill the list, it merges them (at most once a day)
const MEMORY_MAX = 12;
export function windowFor(chat, summary, id) {
  const upto = chat.findIndex((m) => m.id === id);
  const from = summary?.upto ? chat.findIndex((m) => m.id === summary.upto) + 1 : 0;
  const list = chat.slice(Math.max(0, from), upto + 1).filter((m) => !m.failed || m.id === id).slice(-SEND);
  const roll = list.length >= ROLL_AT ? list[list.length - KEEP_AFTER] : null;
  return { list, roll, rollUpto: roll ? list[list.length - KEEP_AFTER - 1].id : null };
}
async function askAgain(id, onState, again = false) {
  const s = S.getState();
  const { list, roll, rollUpto } = windowFor(s.bot.chat, s.bot.summary, id);
  const autos = (s.bot.memory || []).filter((m) => m.auto);
  const tidy = s.bot.learn !== false && (s.bot.memory || []).length >= MEMORY_MAX && autos.length >= 4 && !(Date.now() - (s.bot.tidyAt || 0) < DAY);
  // The reply arrives as it's written: show it growing (st.live), then save the finished one
  let live = '';
  const ctrl = new AbortController();
  current = { id, ctrl };
  try {
    let r = null;
    let failed = null;
    let dropped = false;
    await A.stream('/bot/stream', { reqId: id, messages: list.map((m) => ({ role: m.role, text: m.text, ...(m.voice ? { voice: true } : {}) })), context: s.bot.useData ? contextFor(s, Date.now(), await fitData().catch(() => null)) : '', botName: s.bot.name, library: await libraryText(),
      style: s.bot.style, focus: s.bot.focus || [], memory: (s.bot.memory || []).map((m) => m.text), learn: s.bot.learn !== false,
      summary: s.bot.summary?.text || '', ...(roll ? { rollBefore: roll.text.slice(0, 80) } : {}), ...(tidy ? { tidy: autos.map((m) => m.text) } : {}) }, (l) => {
      if (l.t === 'd') { live += l.x; onState({ live }); }
      else if (l.t === 'reset') { live = ''; onState({ live }); }
      else if (l.t === 'done') r = l;
      else if (l.t === 'error') failed = new Error(l.error);
    }, ctrl.signal).catch((e) => { if (e.stopped || !e.offline || again || !navigator.onLine) throw e; dropped = true; });
    if (!r && !failed && !again && (dropped || live)) {
      // The connection dropped part way: ask once more. The server finished the reply anyway and hands it over free.
      onState({ live: '' });
      await new Promise((ok) => setTimeout(ok, 1500));
      return await askAgain(id, onState, true);
    }
    if (!r) throw failed || new Error(`${s.bot.name} couldn’t answer that. Try again.`);
    S.update((d) => {
      const mine = d.bot.chat.find((m) => m.id === id);
      if (mine) { delete mine.failed; if (r.reaction) mine.react = r.reaction; }
      if (r.summary && rollUpto) d.bot.summary = { text: r.summary, upto: rollUpto };
      // Tidied notes replace the ones it picked up by itself (the ones you added stay exactly as they are)
      if (tidy) d.bot.tidyAt = Date.now();
      if (r.tidy?.length && d.bot.learn !== false) d.bot.memory = [...(d.bot.memory || []).filter((m) => !m.auto), ...r.tidy.map((text) => ({ id: S.uid(), text, auto: true }))];
      // Things the coach picked up from this chat go into "Things it remembers" (marked as from chat). At most 12 in all:
      // when full, the oldest ones it learned by itself make room first, then the oldest of yours.
      const learned = d.bot.learn === false ? [] : (r.remember || []).map((text) => ({ id: S.uid(), text, auto: true }));
      if (learned.length) {
        let mem = [...(d.bot.memory || []), ...learned];
        while (mem.length > 12) { const i = mem.findIndex((x) => x.auto && !learned.includes(x)); mem.splice(i >= 0 ? i : 0, 1); }
        d.bot.memory = mem;
      }
      d.bot.chat.push({ id: S.uid(), rid: id, role: 'bot', text: r.reply, t: Date.now(), ...(r.help && r.help !== 'none' ? { help: r.help } : {}),
        ...(r.suggestions?.length ? { sug: r.suggestions } : {}), ...(r.actions?.length ? { acts: r.actions } : {}),
        ...(learned.length ? { learned: learned.map((x) => ({ id: x.id, text: x.text })) } : {}) });
      d.bot.chat = d.bot.chat.slice(-KEEP);
    });
    if (r.reaction) haptic(10);
    onState({ thinking: false, live: '', error: '', left: r.left });
  } catch (e) {
    // Stopped: keep what Renu had written so far, marked as stopped
    if (e.stopped) {
      S.update((d) => {
        const mine = d.bot.chat.find((m) => m.id === id);
        if (mine) delete mine.failed;
        if (live.trim()) d.bot.chat.push({ id: S.uid(), rid: id, role: 'bot', text: live.trim(), t: Date.now(), stopped: true });
        d.bot.chat = d.bot.chat.slice(-KEEP);
      });
      onState({ thinking: false, live: '', error: '' });
      return;
    }
    if (e.data?.tooYoung) S.update((d) => { d.bot.blocked = true; });
    S.update((d) => { const mine = d.bot.chat.find((m) => m.id === id); if (mine) mine.failed = true; });
    onState({ thinking: false, live: '', error: e.message });
  } finally { busy = false; if (current?.id === id) current = null; }
}
// Stop: tell the server to stop writing (it stops paying for the rest), then let go of the reply
let current = null;
function stopReply() {
  if (!current) return;
  haptic(10);
  A.call('POST', '/bot/stop', { reqId: current.id }).catch(() => {});
  current.ctrl.abort();
}
// The app's exercise library, sent so Renu's workouts only use exercises the app knows (same text every time, so the server caches it)
let library = '';
// (the fitness code loads when Renu first needs it: Renu itself loads at start, the exercise library needn't)
const fitData = () => import('../fitness/data.js');
const startWorkout = (r) => import('../fitness/logger.js').then((m) => m.startWorkout(r));
const libraryText = async () => library || (library = (await fitData()).EXERCISES.map((e) => `${e.id}: ${e.n}`).join('\n'));

/* ---------- buttons under Renu's replies ---------- */
// Renu suggests, the person taps: nothing happens without a tap. One-off actions remember they're done.
const markDone = (msgId, i, extra = {}) => S.update((d) => { const a = d.bot.chat.find((m) => m.id === msgId)?.acts?.[i]; if (a) Object.assign(a, { done: true }, extra); });
const findRoutine = (s, name) => s.fitness.routines.find((r) => r.name.trim().toLowerCase() === String(name).trim().toLowerCase());
const ACT_LOOK = {
  craving_mode: { icon: () => Icon.lifebuoy(), c: '#FF9F0A', label: 'Ride it out' },
  breathe: { icon: () => html`<${Lungs} />`, c: '#5AC8FA', label: 'Start breathing' },
  log_craving: { icon: () => Icon.shield(), c: '#30D158', label: 'Log craving beaten', done: 'Logged' },
  check_in: { icon: () => Icon.checkin(), c: '#A26BFF', label: 'Check in now' },
  start_routine: { icon: () => Icon.dumbbell(), c: '#30D158', label: 'Start workout' },
  plan_ahead: { icon: () => Icon.calendar(), c: '#5E5CE6', label: 'Plan for it' },
};
function runAct(s, m, a, i) {
  haptic(10);
  if (a.type === 'craving_mode') openCravingMode();
  else if (a.type === 'breathe') openSos();
  else if (a.type === 'check_in') location.hash = '#checkin';
  else if (a.type === 'start_routine') { const r = findRoutine(s, a.name); if (r) startWorkout(r); else toast('That routine isn’t saved any more'); }
  else if (a.type === 'plan_ahead') openEvent({ title: a.name, emoji: '📅', date: a.date && a.date >= S.dayKey() ? a.date : S.dayKey(S.addDays(new Date(), 1)), trigger: '', plan: a.note || '' });
  else if (a.type === 'log_craving') {
    const total = s.cravings.filter((c) => c.beaten).length + 1;
    S.update((d) => d.cravings.push({ id: S.uid(), t: Date.now(), quitIds: d.quits.map((q) => q.id), triggers: [], beaten: true, secs: 0 }));
    markDone(m.id, i);
    toast(`Craving beaten. That’s ${total} 🛡️`);
  }
}
function Actions({ s, m }) {
  const acts = (m.acts || []).map((a, i) => ({ a, i }));
  const buttons = acts.filter(({ a }) => a.type !== 'save_routine' && ACT_LOOK[a.type] && (a.type !== 'start_routine' || findRoutine(s, a.name)));
  const workouts = acts.filter(({ a }) => a.type === 'save_routine' && a.exercises?.length);
  if (!buttons.length && !workouts.length) return null;
  return html`
    ${workouts.map(({ a, i }) => html`<${WorkoutCard} key=${i} s=${s} m=${m} a=${a} i=${i} />`)}
    ${buttons.length > 0 && html`<div class="bot-btns">${buttons.map(({ a, i }) => {
      const look = ACT_LOOK[a.type];
      return html`<button key=${i} class="bot-btn ${a.done ? 'done' : ''}" style=${`--c:${look.c}`} disabled=${a.done} onClick=${() => runAct(s, m, a, i)}>
        <span class="bb-ic">${a.done ? Icon.check() : look.icon()}</span>${a.done ? look.done || 'Done' : a.label || look.label}</button>`;
    })}</div>`}`;
}
const repsText = (r) => String(r || '').replace(/(\d)\s*-\s*(\d)/g, '$1–$2');
// A workout Renu wrote, as a card: the exercises with sets × reps, then Save (to your routines) and Start
function WorkoutCard({ s, m, a, i }) {
  const [fit, setFit] = useState(null);
  useEffect(() => { fitData().then(setFit).catch(() => {}); }, []);
  const nameOf = (id) => (fit ? fit.exById(id, s).n : '…');
  const saved = a.rid && s.fitness.routines.find((r) => r.id === a.rid);
  const sets = a.exercises.reduce((n, e) => n + e.sets, 0);
  const asRoutine = () => saved || { name: a.name, ex: a.exercises.map((e) => ({ x: e.id, sets: e.sets, reps: e.reps })) };
  const save = () => {
    haptic(15);
    const rid = S.uid();
    S.update((d) => { d.fitness.routines.push({ id: rid, name: a.name, ex: a.exercises.map((e) => ({ x: e.id, sets: e.sets, reps: e.reps })) }); });
    markDone(m.id, i, { rid });
    toast('Saved to your routines in Fitness');
  };
  return html`<div class="bot-wo">
    <div class="bwo-head"><span class="bwo-ic">${Icon.dumbbell()}</span>
      <div><b>${a.name}</b><small>${a.exercises.length} ${a.exercises.length === 1 ? 'exercise' : 'exercises'} · ${sets} sets</small></div></div>
    <ol class="bwo-list">${a.exercises.map((e, n) => html`<li key=${n}><span class="bwo-n">${n + 1}</span><span class="bwo-name">${nameOf(e.id)}</span><span class="bwo-sets">${e.sets} × ${repsText(e.reps) || '—'}</span></li>`)}</ol>
    <div class="bwo-btns">
      ${saved ? html`<span class="bwo-saved">${Icon.check()} Saved</span>` : html`<button class="bwo-save" onClick=${save}>Save as routine</button>`}
      <button class="bwo-start" disabled=${!!s.fitness.active} onClick=${() => { haptic(12); startWorkout(asRoutine()); }}>Start now</button>
    </div>
  </div>`;
}
const Lungs = () => html`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v7M12 11c-1.5 1.5-3 2-4 2M12 11c1.5 1.5 3 2 4 2"/><path d="M8 7.5C5 8 3.5 12 3.5 16c0 2 1 3.5 3 3.5S10 18 10 15.5V10M16 7.5c3 .5 4.5 4.5 4.5 8.5 0 2-1 3.5-3 3.5S14 18 14 15.5V10"/></svg>`;

/* ---------- help card ---------- */
const tel = (n) => `tel:${n.replace(/\s/g, '')}`;
function HelpCard({ kind }) {
  if (kind === 'crisis') {
    return html`<div class="bot-help crisis" role="note">
      <b>${Icon.lifebuoy()} You don’t have to deal with this alone</b>
      <p>If you or someone else is in danger right now, call 999.</p>
      <div class="bot-help-btns">
        <a class="bh-btn red" href="tel:999">Call 999</a>
        <a class="bh-btn" href=${tel('116 123')}>Samaritans 116 123</a>
        <a class="bh-btn" href="sms:85258?body=SHOUT">Text SHOUT to 85258</a>
      </div>
    </div>`;
  }
  if (kind === 'support') {
    return html`<div class="bot-help" role="note">
      <b>${Icon.lifebuoy()} People who can help</b>
      <div class="bot-help-btns">
        <a class="bh-btn" href=${tel('0300 123 6600')}>FRANK 0300 123 6600</a>
        <a class="bh-btn" href="tel:111">NHS 111</a>
        <a class="bh-btn" href=${tel('116 123')}>Samaritans 116 123</a>
      </div>
      <small>Your GP or a pharmacist can help too, and the NHS Stop Smoking Service is free.</small>
    </div>`;
  }
  return html`<div class="bot-help soft" role="note">
    <b>${Icon.alert()} Worth checking</b>
    <small>Renu wasn’t sure about this one. A pharmacist, your GP, NHS 111 or FRANK (talktofrank.com) can give you a proper answer.</small>
  </div>`;
}

/* ---------- messages ---------- */
// Bot's replies can use "- " bullets, "1. " steps and **bold**: shown as tidy lists, never as raw symbols
const inline = (t) => t.split(/\*\*(.+?)\*\*/g).map((p, i) => (i % 2 ? html`<b>${p}</b>` : p));
export function Rich({ text }) {
  const blocks = [];
  let list = null;
  for (const raw of String(text).split('\n')) {
    const line = raw.trim();
    const bullet = line.match(/^[-•*]\s+(.+)/);
    const num = line.match(/^(\d{1,2})[.)]\s+(.+)/);
    if (bullet || num) {
      const type = bullet ? 'ul' : 'ol';
      if (!list || list.type !== type) { list = { type, items: [] }; blocks.push(list); }
      list.items.push(bullet ? bullet[1] : num[2]);
    } else {
      list = null;
      if (line) blocks.push({ type: 'p', text: line });
    }
  }
  return blocks.map((b) => (b.type === 'p' ? html`<p>${inline(b.text)}</p>`
    : b.type === 'ul' ? html`<ul class="rt-ul">${b.items.map((x) => html`<li><i class="rt-dot"></i><span>${inline(x)}</span></li>`)}</ul>`
      : html`<ol class="rt-ol">${b.items.map((x, i) => html`<li><span class="rt-n">${i + 1}</span><span>${inline(x)}</span></li>`)}</ol>`));
}

function Message({ s, m, onRetry, look, last, editable, onEdit }) {
  const [picking, setPicking] = useState(false);
  // Tapping anywhere outside the open reaction picker closes it
  const acts = useRef(null);
  useEffect(() => {
    if (!picking) return undefined;
    const off = (e) => { if (!acts.current?.contains(e.target)) setPicking(false); };
    document.addEventListener('pointerdown', off, true);
    return () => document.removeEventListener('pointerdown', off, true);
  }, [picking]);
  const react = (e) => { haptic(8); S.update((d) => { const x = d.bot.chat.find((y) => y.id === m.id); if (x) x.react = x.react === e ? undefined : e; }); setPicking(false); };
  if (m.role === 'me') {
    return html`<div class="bot-msg me">
      <div class="bot-col">
        <div class="bot-bubble ${m.failed ? 'failed' : ''} ${m.react ? 'reacted' : ''}">${m.text}
          ${m.react && html`<span class="bot-react" aria-label=${`Reaction ${m.react}`}>${m.react}</span>`}
        </div>
        ${m.failed && html`<button class="bot-retry" onClick=${() => onRetry(m.id)}>${Icon.refresh()} Not sent. Tap to try again</button>`}
        ${editable && !m.failed && html`<button class="bot-edit" onClick=${() => onEdit(m)}><${Pencil} /> Edit</button>`}
      </div>
    </div>`;
  }
  return html`<div class="bot-msg bot">
    <${BotAvatar} look=${look} size=${30} />
    <div class="bot-col">
      <div class=${`bot-text ${Date.now() - (m.t || 0) < 4000 ? 'fresh' : ''}`}><${Rich} text=${m.text} />${m.stopped && html`<span class="bot-stopped">Stopped</span>`}</div>
      ${m.help && html`<${HelpCard} kind=${m.help} />`}
      ${m.acts?.length > 0 && html`<${Actions} s=${s} m=${m} />`}
      ${(m.learned || []).filter((x) => (s.bot.memory || []).some((y) => y.id === x.id)).map((x) => html`<div class="bot-learned" key=${x.id}>
        <span>${Icon.check()} Remembered: ${x.text}</span>
        <button class="link sm" onClick=${() => { haptic(); S.update((d) => { d.bot.memory = (d.bot.memory || []).filter((y) => y.id !== x.id); }); toast('Forgotten'); }}>Forget</button></div>`)}
      <div class="bot-acts" ref=${acts}>
        ${m.react && !picking && html`<button class="bot-mine" onClick=${() => setPicking(true)} aria-label=${`Your reaction ${m.react}. Change it`}>${m.react}</button>`}
        ${picking
          ? html`<div class="bot-pick" role="group" aria-label="React">${MY_REACTIONS.map((e) => html`<button class=${m.react === e ? 'on' : ''} onClick=${() => react(e)} aria-label=${`React ${e}`}>${e}</button>`)}</div>`
          : !m.react && html`<button class="bot-react-btn" onClick=${() => setPicking(true)} aria-label="Add a reaction"><${Smile} /> React</button>`}
        ${!picking && m.rid && (last || m.vote) && html`<${Vote} m=${m} />`}
        ${!picking && html`<button class="bot-copy" aria-label="Copy reply" onClick=${() => copyReply(m.text)}><${CopyIc} /></button>`}
      </div>
      ${m.vote === -1 && !m.why && html`<div class="bot-why" role="group" aria-label="What was wrong?">
        <span>What was wrong?</span>${WHY.map(([k, l]) => html`<button key=${k} onClick=${() => vote(m, -1, k)}>${l}</button>`)}</div>`}
    </div>
  </div>`;
}

// Thumbs up / down on a reply: only the vote (and a reason for a thumbs down) goes to the server, never the words,
// so the admin page can show how Renu is doing
const WHY = [['unhelpful', 'Not helpful'], ['wrong', 'Wrong'], ['long', 'Too long'], ['style', 'Not my style']];
function vote(m, v, why) {
  haptic(8);
  const next = why ? v : m.vote === v ? 0 : v;
  S.update((d) => { const x = d.bot.chat.find((y) => y.id === m.id); if (x) { x.vote = next || undefined; x.why = why || undefined; } });
  if (why) toast('Thanks. That helps Renu get better');
  else if (next === -1) requestAnimationFrame(() => document.querySelector('.bot-end')?.scrollIntoView({ block: 'end', behavior: 'smooth' }));
  A.call('POST', '/bot/feedback', { reqId: m.rid, vote: next, ...(why ? { reason: why } : {}) }).catch(() => {});
}
function Vote({ m }) {
  const thumb = (down) => html`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style=${down ? 'transform:rotate(180deg)' : ''}><path d="M7 10v11H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h3zM7 10l4-7a2.5 2.5 0 0 1 2.5 2.5V9h5.2a2 2 0 0 1 2 2.3l-1.3 8A2 2 0 0 1 17.4 21H7"/></svg>`;
  return html`<span class="bot-vote">
    <button class=${m.vote === 1 ? 'on' : ''} aria-pressed=${m.vote === 1} aria-label="Good reply" onClick=${() => vote(m, 1)}>${thumb(false)}</button>
    <button class=${m.vote === -1 ? 'on' : ''} aria-pressed=${m.vote === -1} aria-label="Not a good reply" onClick=${() => vote(m, -1)}>${thumb(true)}</button>
  </span>`;
}
// Copy a reply as plain text (the app turns off text selection, so this is the way to copy)
async function copyReply(text) {
  const plain = String(text).replace(/\*\*(.+?)\*\*/g, '$1');
  let ok = false;
  try { await navigator.clipboard.writeText(plain); ok = true; } catch {
    // Older phones (or no clipboard permission): the old way, through a hidden text box
    const ta = Object.assign(document.createElement('textarea'), { value: plain, readOnly: true });
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;user-select:text;-webkit-user-select:text';
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, plain.length);
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
  }
  if (ok) { haptic(8); toast('Copied'); } else toast('Couldn’t copy on this phone');
}
const CopyIc = () => html`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 9V6.5A2.5 2.5 0 0 0 12.5 4h-6A2.5 2.5 0 0 0 4 6.5v6A2.5 2.5 0 0 0 6.5 15H9"/></svg>`;
const Pencil = () => html`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>`;
const Mic = () => html`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>`;
const Headphones = () => html`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4.5" height="6.5" rx="2"/><rect x="16" y="14" width="4.5" height="6.5" rx="2"/></svg>`;
const StopIc = () => html`<svg viewBox="0 0 24 24" class="ic"><rect x="6" y="6" width="12" height="12" rx="3" fill="currentColor"/></svg>`;
// The voice Renu speaks with, a preview, and how to get a more natural one (the phone's Enhanced and Premium voices
// are far better than the default, but have to be downloaded once)
function VoiceRow({ name }) {
  const [, tick] = useState(0);
  useEffect(() => { const on = () => tick((x) => x + 1); speechSynthesis.addEventListener?.('voiceschanged', on); return () => speechSynthesis.removeEventListener?.('voiceschanged', on); }, []);
  const v = voiceInfo();
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
  return html`<div class="row coach-voice">
    <span class="row-main"><span class="row-title">${v.name ? `Voice: ${v.name.replace(/\s*\(.*?\)\s*/g, ' ').trim()}` : 'Voice'}</span>
      <span class="row-sub">${v.good ? 'One of your phone’s natural voices.' : ios ? 'For a more natural voice: Settings → Accessibility → Spoken Content → Voices → English, then download an Enhanced or Premium British voice.' : 'Your phone’s settings may have more natural voices to download.'}</span></span>
    <button class="btn btn-tinted sm" onClick=${() => { haptic(8); unlockSpeech(); say(`Hi, I’m ${name}. I’ll talk you through it whenever you need me.`, { interrupt: true }); }}>Hear ${name}</button>
  </div>`;
}
const Smile = () => html`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`;
const Moon = () => html`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`;

/* ---------- settings ---------- */
// "Your coach": how the coach looks, how it talks (presets and four sliders, with an example reply), what it focuses on,
// and things it remembers. Saved in your own data and sent with each message.
const STYLE0 = { tone: 2, length: 2, energy: 2, push: 2 };
const SLIDERS = [
  { k: 'tone', a: 'Gentle', b: 'Direct' },
  { k: 'length', a: 'Short', b: 'Detailed' },
  { k: 'energy', a: 'Calm', b: 'Upbeat' },
  { k: 'push', a: 'Supportive', b: 'Challenging' },
];
const PRESETS = [
  { id: 'coach', l: 'Coach', style: { tone: 3, length: 2, energy: 3, push: 3 } },
  { id: 'friend', l: 'Friend', style: { tone: 1, length: 1, energy: 3, push: 1 } },
  { id: 'calm', l: 'Calm guide', style: { tone: 0, length: 2, energy: 0, push: 0 } },
  { id: 'straight', l: 'Straight talker', style: { tone: 4, length: 0, energy: 2, push: 3 } },
];
const FOCUS = [{ id: 'quitting', l: 'Quitting' }, { id: 'fitness', l: 'Fitness' }, { id: 'sleep', l: 'Sleep' }, { id: 'mood', l: 'Mood' }, { id: 'money', l: 'Money' }];
// A short sample of how the coach would answer "I'm craving", so the sliders' effect is easy to see
function exampleReply(st) {
  const first = st.tone >= 3 ? 'Breathe. Ten slow breaths, right now.' : st.tone <= 1 ? 'No pressure. Maybe try a few slow breaths and see how you feel?' : 'Let’s ride this out. Try ten slow breaths.';
  const why = st.length >= 3 ? ' Cravings usually peak within a few minutes, so slowing down gives this one time to pass.' : '';
  const push = st.push >= 3 ? ' Then a five-minute walk.' : st.push <= 1 ? ' I’m here if it gets hard.' : '';
  const lift = st.energy >= 3 ? ' You’ve got this!' : st.energy <= 1 ? '' : ' You can do this.';
  return st.length === 0 ? first : `${first}${why}${push}${lift}`;
}

// The Personality page, shown in Renu's tab when you pick "Personality" under its name (Renu's name itself is fixed)
function Personality({ s }) {
  const [memText, setMemText] = useState('');
  const b = s.bot;
  const style = { ...STYLE0, ...(b.style || {}) };
  const set = (patch) => { haptic(6); S.update((d) => Object.assign(d.bot, patch)); };
  const addMemory = () => {
    const t = memText.trim().slice(0, 120);
    if (!t) return;
    haptic(10); S.update((d) => { d.bot.memory = [...(d.bot.memory || []), { id: S.uid(), text: t }].slice(-12); });
    setMemText('');
  };
  return html`<div class="bot-personality">
      <${Group} header="Talk to me like a…" footer="A quick start. It sets the sliders below, which you can still fine-tune.">
        <div class="chip-row pad-chips coach-presets">${PRESETS.map((p) => html`<button key=${p.id} class="chip big ${b.preset === p.id ? 'on' : ''}" style="--c:#3B9BFF"
          onClick=${() => set({ preset: b.preset === p.id ? '' : p.id, style: b.preset === p.id ? { ...STYLE0 } : { ...p.style } })}>${p.l}</button>`)}</div>
      </${Group}>

      <${Group} header="Coaching style" footer="Safety and accuracy always come first, whatever the style.">
        <div class="pad coach-sliders">
          ${SLIDERS.map((x) => { const v = style[x.k]; return html`<div class="coach-slider" key=${x.k}>
            <div class="coach-ends"><span class=${v < 2 ? 'on' : ''}>${x.a}</span><span class=${v > 2 ? 'on' : ''}>${x.b}</span></div>
            <input type="range" min="0" max="4" step="1" value=${v} aria-label=${`${x.a} to ${x.b}`} style=${`--c:#3B9BFF;--p:${v * 25}%`}
              onInput=${(e) => { const n = +e.target.value; if (n !== v) { haptic(4); S.update((d) => { d.bot.style = { ...STYLE0, ...d.bot.style, [x.k]: n }; d.bot.preset = ''; }); } }} />
          </div>`; })}
          <div class="coach-example"><${BotAvatar} look=${b.look} size=${26} /><p>${exampleReply(style)}</p></div>
        </div>
      </${Group}>

      <${Group} header="Focus on" footer=${`${b.name}’s ideas and suggestions lean towards these.`}>
        <div class="chip-row pad-chips coach-focus">${FOCUS.map((f) => { const on = (b.focus || []).includes(f.id); return html`<button key=${f.id} class="chip big ${on ? 'on' : ''}" style="--c:#30D158"
          onClick=${() => { haptic(); S.update((d) => { const cur = d.bot.focus || []; d.bot.focus = on ? cur.filter((x) => x !== f.id) : [...cur, f.id]; }); }}>${f.l}</button>`; })}</div>
      </${Group}>

      <${Group} header=${`Things ${b.name} remembers`} footer=${`${b.name} uses these in every chat when they’re relevant. Only you can see and change them.`}>
        ${(b.memory || []).map((m) => html`<div class="row coach-mem" key=${m.id}><span class="row-main"><span class="row-title">${m.text}</span>${m.auto && html`<span class="row-sub">From chat</span>`}</span>
          <button class="icon-btn muted" aria-label=${`Forget “${m.text}”`} onClick=${() => { haptic(); S.update((d) => { d.bot.memory = (d.bot.memory || []).filter((x) => x.id !== m.id); }); }}>${Icon.trash()}</button></div>`)}
        ${(b.memory || []).length < 12 && html`<form class="row coach-add" onSubmit=${(e) => { e.preventDefault(); addMemory(); }}>
          <input placeholder="e.g. I crave most after work" maxlength="120" value=${memText} onInput=${(e) => setMemText(e.target.value)} aria-label="Something to remember" />
          <button class="btn btn-tinted sm" type="submit" disabled=${!memText.trim()}>Add</button></form>`}
        <${Row} icon=${Icon.sparkle()} tint="#5AC8FA" title="Learn from our chats" sub=${`${b.name} saves useful things you tell it`}><${Toggle} on=${b.learn !== false} onChange=${(v) => set({ learn: v })} label="Learn from our chats" /></${Row}>
      </${Group}>
      ${canSpeak() && html`<${Group} header="Voice" footer=${`Tap the mic in the message box to talk to ${b.name}, or the headphones for hands-free: it listens, answers aloud, then listens again until you say “that’s all”. With headphones or smart glasses connected, it uses those. Your phone turns your speech into text (on iPhone, Apple may process it); Renuvia doesn’t keep any recordings.`}>
        <${Row} icon=${html`<${Headphones} />`} tint="#5AC8FA" title="Read every reply aloud" sub="Even the ones you type"><${Toggle} on=${!!b.readAloud} onChange=${(v) => set({ readAloud: v })} label="Read every reply aloud" /></${Row}>
        <${VoiceRow} name=${b.name} />
      </${Group}>`}
      <${Group} header="Look">
        <div class="bot-looks">${LOOKS.map((l) => html`<button class="bot-look ${b.look === l.id ? 'on' : ''}" onClick=${() => set({ look: l.id })} aria-pressed=${b.look === l.id}>
          <${BotAvatar} look=${l.id} size=${48} /><small>${l.name}</small></button>`)}</div>
      </${Group}>
      <${Group} header="Background">
        <div class="bot-looks">${BGS.map((g) => html`<button class="bot-bgopt ${b.bg === g.id ? 'on' : ''}" onClick=${() => set({ bg: g.id })} aria-pressed=${b.bg === g.id}>
          <span style=${`background:linear-gradient(${g.top}, ${g.bottom})`}></span><small>${g.name}</small></button>`)}</div>
      </${Group}>

      <${Group} header="Personal" footer=${`${b.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${Row} icon=${Icon.sliders()} tint="#3B9BFF" title="Use my Renuvia data"><${Toggle} on=${b.useData} onChange=${(v) => set({ useData: v })} label="Use my Renuvia data" /></${Row}>
      </${Group}>
      <${Group}>
        <${Row} icon=${Icon.trash()} danger title="Clear chat" onClick=${() => confirmSheet({ title: 'Clear chat?', text: `This deletes your messages with ${b.name} on all your devices.`, confirm: 'Clear Chat', onConfirm: () => { S.update((d) => { d.bot.chat = []; delete d.bot.summary; }); toast('Chat cleared'); } })} />
      </${Group}>
    </div>`;
}
export const bgStyle = (id) => { const g = bgOf(id); return `background:radial-gradient(120% 70% at 50% 0%, ${g.top}, ${g.bottom} 75%)`; };

/* ---------- the tab ---------- */
// On phones the keyboard covers the bottom of the screen: lift the message box above it and hide the tab bar
// True while the chat is scrolled to (or near) the newest message
function useAtEnd() {
  const [at, setAt] = useState(true);
  useEffect(() => {
    let raf = 0;
    const check = () => { raf = 0; setAt(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 140); };
    const on = () => { if (!raf) raf = requestAnimationFrame(check); };
    window.addEventListener('scroll', on, { passive: true });
    const t = setTimeout(on, 120); // where the chat ends up once it has opened
    window.addEventListener('resize', on);
    return () => { clearTimeout(t); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return at;
}
function useKeyboard() {
  const [kb, setKb] = useState(0);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return undefined;
    const on = () => setKb(Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)));
    vv.addEventListener('resize', on); vv.addEventListener('scroll', on);
    return () => { vv.removeEventListener('resize', on); vv.removeEventListener('scroll', on); };
  }, []);
  useEffect(() => { document.documentElement.classList.toggle('kb-open', kb > 80); return () => document.documentElement.classList.remove('kb-open'); }, [kb > 80]);
  return kb > 80 ? kb : 0;
}

// The line under Bot's name: what it's doing right now
// Only when something is happening (otherwise just the name)
const statusFor = (thinking, voice) => (voice === 'listening' ? 'Listening…' : voice === 'speaking' ? 'Speaking…' : voice === 'tap' ? 'Tap the mic to talk'
  : thinking ? 'Thinking…' : !navigator.onLine ? 'Offline' : '');

// Suggestions that open part of the app straight away (Renu is told to write these exactly; the patterns allow a little leeway)
export function shortcutFor(q) {
  const t = String(q).toLowerCase().replace(/[’']/g, '');
  if (/^(do|start|open)?\s*(todays|my|a)?\s*check.?in( now)?$/.test(t)) return () => { location.hash = '#checkin'; };
  if (/^(start|open)\s+craving mode$/.test(t)) return () => openCravingMode();
  if (/^(start|open)\s+(the\s+)?breathing( exercise)?$/.test(t)) return () => openSos();
  if (/^(open|show)\s+my\s+(workouts|routines|training)$/.test(t)) return () => { location.hash = '#fitness'; };
  return null;
}

// Shown before the first message: a greeting, today at a glance, and four ways to start
const STARTS = [
  { open: () => openCravingMode(), t: 'I’m craving', sub: 'Ride it out together', icon: () => Icon.lifebuoy(), c: '#FF9F0A' },
  { q: 'Plan a workout for me', t: 'Plan a workout', sub: 'Fits your routines', icon: () => Icon.dumbbell(), c: '#30D158' },
  { q: 'How am I doing?', t: 'How am I doing?', sub: 'A look at your week', icon: () => Icon.progress(), c: '#3B9BFF' },
  { q: 'Tips for sleeping better', t: 'Sleep better', sub: 'Simple tips tonight', icon: () => html`<${Moon} />`, c: '#A26BFF' },
];
function Welcome({ s, name, onAsk }) {
  const first = A.getSession()?.user?.firstName;
  const top = [...s.quits].sort((a, b) => S.quitElapsed(b) - S.quitElapsed(a))[0];
  const days = top ? Math.floor(S.quitElapsed(top) / DAY) : null;
  const checked = !!s.checkins[S.dayKey()]?.mood;
  const weekFrom = S.weekStart(new Date()).getTime();
  const wos = (s.fitness?.workouts || []).filter((w) => w.end && new Date(w.end).getTime() >= weekFrom).length;
  return html`<div class="bot-welcome">
    <h2>Hi${first ? ` ${first}` : ''}</h2>
    <p>I’m ${name}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${top && html`<div><b>${days}</b><small>${days === 1 ? 'day' : 'days'} ${top.label} free</small></div>`}
      <div><b class=${checked ? 'ok' : ''}>${checked ? 'Done' : 'Not yet'}</b><small>Check-in today</small></div>
      <div><b>${wos}</b><small>${wos === 1 ? 'workout' : 'workouts'} this week</small></div>
    </div>
    <div class="bot-starts">${STARTS.map((x) => html`<button class="bot-start" style=${`--c:${x.c}`} onClick=${() => (x.open ? x.open() : onAsk(x.q))}>
      <span class="bs-ic">${x.icon()}</span><b>${x.t}</b><small>${x.sub}</small></button>`)}</div>
  </div>`;
}

export function Bot({ s }) {
  const b = s.bot;
  const [st, setSt] = useState({ thinking: busy, error: '', left: null });
  const [text, setText] = useState('');
  const kb = useKeyboard();
  const [page, setPage] = useState('chat');
  const end = useRef(null);
  const box = useRef(null);
  const age = S.ageOf(s.profile);
  const blocked = b.blocked || (age != null && age < 18);
  const count = b.chat.length;
  const onState = (x) => setSt((o) => ({ ...o, ...x }));
  // Newest message in view: straight away when the tab opens, smoothly as new ones arrive
  const first = useRef(true);
  useLayoutEffect(() => {
    // (on opening, wait a frame: the tab switch puts back the old scroll position after this runs)
    if (count && first.current) requestAnimationFrame(() => end.current?.scrollIntoView({ block: 'end' }));
    else if (count) end.current?.scrollIntoView({ block: 'end', behavior: 'smooth' });
    first.current = false;
  }, [count, st.thinking]);
  // While a reply is being written, follow it down, unless they've scrolled up to read something
  useLayoutEffect(() => {
    if (st.live && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 220) end.current?.scrollIntoView({ block: 'end' });
  }, [st.live]);
  // Keyboard opening or closing: jump (no slide) so the newest message sits just above the message box.
  // iPhones also draw the typing cursor where the box was before it moved up, until you type: setting the
  // selection again makes Safari redraw the cursor inside the box.
  useLayoutEffect(() => {
    if (count) end.current?.scrollIntoView({ block: 'end' });
    const ta = box.current;
    if (!ta || document.activeElement !== ta) return undefined;
    const fix = () => { if (document.activeElement === ta) { const a = ta.selectionStart; const z = ta.selectionEnd; ta.setSelectionRange(a, z); } };
    const f = requestAnimationFrame(fix);
    const t = setTimeout(fix, 320);
    return () => { cancelAnimationFrame(f); clearTimeout(t); };
  }, [kb]);
  /* ---- voice: talk to Renu and hear it answer (through headphones or glasses if they're connected) ---- */
  // vstate: '' | 'listening' | 'speaking' | 'tap' (hands-free is waiting for a tap: the phone wouldn't start listening by itself)
  const [vstate, setV] = useState('');
  const [hands, setHands] = useState(false);
  const handsRef = useRef(false);
  handsRef.current = hands;
  const stopL = useRef(null);
  const spk = useRef(null);
  const speakNext = useRef(false);
  const quiet = useRef(0);
  const canVoice = canListen();
  const endHands = (note) => {
    if (handsRef.current) chime('end');
    setHands(false); handsRef.current = false; keepAwake(false);
    stopL.current?.(); stopL.current = null; spk.current?.cancel(); spk.current = null; setV('');
    if (note) toast(note);
  };
  const heard = (said) => {
    const t = said.trim();
    if (!t) {
      // Nothing said: in hands-free, listen once more, then switch off after two silences in a row
      quiet.current++;
      if (handsRef.current && quiet.current < 2) { startListening(); return; }
      setText('');
      if (handsRef.current) endHands('Hands-free off');
      else setV('');
      return;
    }
    quiet.current = 0;
    setText('');
    if (isGoodbye(t)) { endHands('Hands-free off'); return; }
    // "Start breathing", "open craving mode"…: open it straight away, nothing sent to Renu
    const open = shortcutFor(t.replace(/^renu[, ]+/i, '').replace(/[.!?]$/, ''));
    if (open) { if (/breath/i.test(t)) talkBreathingOnce(); endHands(); haptic(10); open(); return; }
    setV('');
    chime('sent');
    speakNext.current = canSpeak();
    send(t, onState, true);
  };
  function startListening() {
    if (!canVoice) { toast('Talking to Renu needs Safari or Chrome'); return; }
    spk.current?.cancel(); spk.current = null;
    setText(''); setV('listening');
    // A short chime says "your turn" (you may not be looking at the screen). Listening starts straight away: iPhones only
    // let a tap start the microphone there and then
    chime('listen');
    stopL.current = startRec();
  }
  function startRec() {
    return listen({
      onText: (t) => setText(t),
      onEnd: (t) => { stopL.current = null; heard(t); },
      onError: (code) => {
        stopL.current = null;
        // The phone wants a tap before it listens again: hands-free waits for one
        if (handsRef.current && code === 'not-allowed') { setV('tap'); return; }
        setV('');
        if (handsRef.current) endHands();
        toast(code === 'not-allowed' || code === 'service-not-allowed' ? 'Allow the microphone for Renuvia in Settings to talk to Renu' : 'Couldn’t hear that. Try again');
      },
    });
  }
  const tapMic = () => {
    haptic(10);
    if (vstate === 'listening') { stopL.current?.(); return; } // stop now: what was heard is sent
    unlockSpeech();
    quiet.current = 0;
    startListening();
  };
  const toggleHands = () => {
    if (hands) { haptic(8); endHands(); return; }
    haptic(12); unlockSpeech();
    setHands(true); handsRef.current = true; keepAwake(true);
    quiet.current = 0;
    startListening();
  };
  // Reading the reply aloud, sentence by sentence as it's written; in hands-free, listening again once it's said
  const wasThinking = useRef(false);
  useEffect(() => {
    if (st.thinking && !wasThinking.current && (speakNext.current || (b.readAloud && canSpeak()))) {
      speakNext.current = false;
      spk.current = speaker({
        onStart: () => setV('speaking'),
        onDone: () => { spk.current = null; setV(''); if (handsRef.current) startListening(); },
      });
    }
    if (!st.thinking && wasThinking.current && spk.current) {
      const last = S.getState().bot.chat.slice(-1)[0];
      if (last?.role === 'bot' && !last.stopped) spk.current.finish(last.text);
      else { spk.current.cancel(); spk.current = null; setV(handsRef.current ? 'tap' : ''); }
    }
    wasThinking.current = st.thinking;
  }, [st.thinking]);
  useEffect(() => { if (st.live) spk.current?.feed(st.live); }, [st.live]);
  // Leaving Renu stops listening and talking
  useEffect(() => () => { stopL.current?.(); spk.current?.cancel(); keepAwake(false); }, []);
  const stopAll = () => { spk.current?.cancel(); spk.current = null; setV(''); stopReply(); };

  // A tapped suggestion that's an app shortcut opens that screen without asking Renu (saves a message);
  // anything typed always goes to Renu
  const ask = (q) => { spk.current?.cancel(); spk.current = null; return send(q, onState); };
  const tapSuggestion = (q) => { const go = shortcutFor(q); if (go) { haptic(10); go(); } else ask(q); };
  const go = () => { if (st.thinking || !text.trim()) return; const t = text; setText(''); if (box.current) box.current.style.height = ''; ask(t); };
  // Edit: their latest message goes back in the box (and it and Renu's reply to it come out of the chat), to fix and send again
  const edit = (m) => {
    haptic(8);
    S.update((d) => { const i = d.bot.chat.findIndex((x) => x.id === m.id); if (i >= 0) d.bot.chat.splice(i); });
    setText(m.text);
    requestAnimationFrame(() => { const ta = box.current; if (!ta) return; ta.focus(); ta.style.height = ''; ta.style.height = Math.min(120, ta.scrollHeight) + 'px'; ta.setSelectionRange(ta.value.length, ta.value.length); });
  };
  const retry = (id) => { if (busy) return; onState({ thinking: true, error: '' }); busy = true; askAgain(id, onState); };
  const status = statusFor(st.thinking, vstate);
  // Renu's follow-up ideas for its latest reply sit just above the message box, only while you're at the
  // bottom of the chat: scrolling up to read older messages hides them, coming back down shows them again
  const atEnd = useAtEnd();
  const lastMsg = b.chat[b.chat.length - 1];
  const sugs = !st.thinking && !blocked && b.agreedAt && lastMsg?.role === 'bot' && lastMsg.sug?.length ? lastMsg.sug : [];

  // Under Renu's name: pick the page, Chat or Personality (tapping Renu's face opens Personality too)
  const canPick = !blocked && !!b.agreedAt;
  const show = (p) => { if (p === page) return; haptic(); setPage(p); window.scrollTo(0, 0); };
  const head = html`<header class="bot-head">
    <span class="bot-aura float ${st.thinking ? 'busy' : ''}" role=${canPick ? 'button' : undefined} tabindex=${canPick ? 0 : undefined} aria-label=${canPick ? `${b.name}: personality` : undefined} onClick=${() => canPick && show('personality')}><${BotAvatar} look=${b.look} size=${64} thinking=${st.thinking} alive /></span>
    <div class="bot-who island ${st.thinking || vstate ? 'busy' : ''} ${canPick ? 'tappable' : ''}" key=${status} role=${canPick ? 'button' : undefined} tabindex=${canPick ? 0 : undefined} onClick=${() => canPick && show('personality')}>
      <div class="bot-name">${b.name}</div>
      ${status && html`<div class="bot-status ${st.thinking || vstate ? 'busy' : status === 'Offline' ? 'off' : ''}" role="status"><i class="island-dot" aria-hidden="true"></i>${status}</div>`}
    </div>
    ${canPick && html`<div class="bot-pages" role="tablist" aria-label=${`${b.name} pages`}>
      ${[['chat', 'Chat'], ['personality', 'Personality']].map(([id, l]) => html`<button key=${id} role="tab" aria-selected=${page === id} class=${page === id ? 'on' : ''} onClick=${() => show(id)}>${l}</button>`)}
    </div>`}
  </header>`;

  let body;
  if (blocked) {
    body = html`<div class="bot-intro"><h2>${b.name} is for adults</h2>
      <p>The AI coach is only for people aged 18 and over, because it talks about health and substances.</p>
      <p>Everything else in Renuvia is yours to use. If you need to talk to someone, FRANK (0300 123 6600) and your GP are there for you, and Samaritans (116 123) any time.</p></div>`;
  } else if (!b.agreedAt) {
    const point = (icon, c, t, d) => html`<div class="bot-point"><span class="bp-ic" style=${`--c:${c}`}>${icon}</span><div><b>${t}</b><small>${d}</small></div></div>`;
    body = html`<div class="bot-intro">
      <h2>Meet ${b.name}, your coach</h2>
      <p>Ask about cravings, quitting, workouts, sleep or habits. ${b.name} knows your Renuvia progress, so answers fit you.</p>
      ${point(Icon.shield(), '#30D158', 'A coach, not a doctor', 'For medicines or symptoms, talk to a pharmacist, your GP or NHS 111. In an emergency, call 999.')}
      ${point(Icon.check(), '#3B9BFF', 'Honest when unsure', `If ${b.name} isn’t certain, it says so and points you to the right people.`)}
      ${point(Icon.lock(), '#A26BFF', 'Private', 'Replies are written by Claude, an AI from Anthropic. It gets your messages and a short summary of your Renuvia data (you can turn that off). Your chat is saved in your own encrypted data.')}
      <button class="btn btn-primary block big" onClick=${() => { haptic(10); S.update((d) => { d.bot.agreedAt = Date.now(); }); }}>Start Chatting</button>
    </div>`;
  } else if (page === 'personality') {
    body = html`<${Personality} s=${s} />`;
  } else {
    const lastId = b.chat[b.chat.length - 1]?.id;
    const lastMineId = [...b.chat].reverse().find((m) => m.role === 'me')?.id;
    body = html`<div class="bot-chat">
      ${!count && html`<${Welcome} s=${s} name=${b.name} onAsk=${ask} />`}
      ${b.chat.map((m) => html`<${Message} key=${m.id} s=${s} m=${m} look=${b.look} onRetry=${retry} last=${m.id === lastId && !st.thinking}
        editable=${m.id === lastMineId && !st.thinking} onEdit=${edit} />`)}
      ${st.thinking && html`<div class="bot-msg bot"><${BotAvatar} look=${b.look} size=${30} thinking /><div class="bot-col">${st.live
        ? html`<div class="bot-text live" aria-live="polite"><${Rich} text=${st.live} /></div>`
        : html`<div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div>`}</div></div>`}
      ${st.error && html`<p class="bot-err">${st.error}</p>`}
      ${st.left != null && st.left <= 10 && html`<p class="bot-note">${st.left} ${st.left === 1 ? 'message' : 'messages'} left today</p>`}
      <div ref=${end} class="bot-end ${sugs.length ? 'with-sugs' : ''}"></div>
    </div>`;
  }

  const canType = !blocked && !!b.agreedAt && page === 'chat';
  // Hands-free: a calm full screen for when you're walking about. Big Renu, what's being said, one End button.
  const lastBot = [...b.chat].reverse().find((m) => m.role === 'bot');
  const caption = vstate === 'listening' ? text : st.thinking && st.live ? st.live : st.thinking ? '' : vstate === 'speaking' ? lastBot?.text || '' : '';
  const handsView = hands && html`<div class="hf" role="dialog" aria-label="Hands-free with ${b.name}">
    <div class="hf-bg" style=${bgStyle(b.bg)} aria-hidden="true"></div>
    <div class=${`hf-orb ${vstate === 'listening' ? 'listening' : vstate === 'speaking' ? 'speaking' : st.thinking ? 'thinking' : ''}`} aria-hidden="true"><${BotAvatar} look=${b.look} size=${150} thinking=${st.thinking} alive /></div>
    <div class="hf-status" role="status">${statusFor(st.thinking, vstate) || 'Hands-free'}</div>
    <p class="hf-caption">${String(caption).replace(/\*\*(.+?)\*\*/g, '$1').split('\n').filter(Boolean).slice(-3).join(' ')}</p>
    <div class="hf-btns">
      ${(vstate === 'tap' || !vstate) && !st.thinking && html`<button class="btn btn-tinted big" onClick=${tapMic}>${Icon.mic()} Tap to Talk</button>`}
      ${st.thinking && html`<button class="btn btn-plain" onClick=${stopAll}>Stop</button>`}
      <button class="btn btn-primary big hf-end" onClick=${() => endHands()}>End Hands-Free</button>
    </div>
    <small class="hf-tip">Say “that’s all” to finish</small>
  </div>`;
  return html`<div class=${`bot-page ${st.thinking ? 'thinking' : ''}`}>
    <div class="bot-bg" style=${bgStyle(b.bg)} aria-hidden="true"></div>
    ${head}
    ${body}
    ${handsView}
    ${canType && html`<form class=${`bot-compose ${st.thinking ? 'thinking' : ''}`} style=${kb ? `bottom:${kb}px` : ''} onSubmit=${(e) => { e.preventDefault(); go(); }}>
      ${sugs.length > 0 && html`<div class=${`bot-sugs dock ${atEnd ? "" : "away"}`} key=${lastMsg.id} aria-hidden=${!atEnd}>${sugs.map((q) => html`<button type="button" class="bot-sug" onClick=${() => tapSuggestion(q)}>${q}</button>`)}</div>`}
      <div class=${`bot-field ${vstate === 'listening' ? 'listening' : ''}`}>
        ${canVoice && canSpeak() && html`<button type="button" class=${`bot-hands ${hands ? 'on' : ''}`} aria-pressed=${hands} aria-label=${hands ? 'Hands-free on. Tap to end' : 'Hands-free: talk and listen'} onClick=${toggleHands}><${Headphones} /></button>`}
        <textarea ref=${box} rows="1" maxlength=${MAX_LEN} placeholder=${vstate === 'listening' ? `Speak to ${b.name}` : `Talk to ${b.name}`} value=${text} aria-label=${`Talk to ${b.name}`}
          onInput=${(e) => { setText(e.target.value); e.target.style.height = ''; e.target.style.height = Math.min(120, e.target.scrollHeight) + 'px'; }}
          onKeyDown=${(e) => { if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) { e.preventDefault(); go(); } }}></textarea>
        ${st.thinking ? html`<button class="bot-send stop" type="button" onClick=${stopAll} aria-label="Stop">${StopIc()}</button>`
          : canVoice && (vstate === 'listening' || vstate === 'tap' || !text.trim()) ? html`<button class=${`bot-send mic ${vstate === 'listening' ? 'on' : ''}`} type="button" onClick=${tapMic} aria-label=${vstate === 'listening' ? 'Stop listening and send' : 'Talk'}><${Mic} /></button>`
          : html`<button class="bot-send" type="submit" disabled=${!text.trim()} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>`}
      </div>
    </form>`}
  </div>`;
}
