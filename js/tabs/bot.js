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
import { GoalIcon, lineIcon } from '../goal-icons.js';
import { LOOKS, BGS, lookOf, bgOf, BotAvatar, renuOpen, bgStyle } from '../renu-core.js';
import { billingOn, checkRenuWarnings, useBilling, meterText, openPricing, openSubscription, buyTopup, TOPUP_PRICE } from '../billing.js';
export { LOOKS, BGS, BotAvatar, renuOpen, bgStyle };
// Craving mode loads the first time it's opened
const openCravingMode = () => import('./craving.js').then((m) => m.openCravingMode()).catch(() => toast('Couldn’t open craving mode. Check your connection.'));

const KEEP = 80;          // messages saved on the phone
const SEND = 20;          // recent messages sent with each question
const MAX_LEN = 1500;

const MY_REACTIONS = ['❤️', '👍', '😂', '🙌', '🔥', '🤔'];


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
  const planned = (r) => (r.days?.length ? ` (planned ${r.days.map((i) => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]).join('/')})` : '');
  if (s.fitness?.routines?.length && fit) {
    lines.push('Saved routines (exercise id: name, sets × reps):');
    for (const r of s.fitness.routines.slice(0, 10)) lines.push(`- "${r.name}"${planned(r)}: ${r.ex.slice(0, 14).map((e) => `${e.x}: ${fit.exById(e.x, s)?.n || e.x} ${e.sets || 3}×${e.reps || '8-12'}`).join('; ')}`);
  } else if (s.fitness?.routines?.length) lines.push(`Saved routines: ${s.fitness.routines.slice(0, 10).map((r) => `${r.name}${planned(r)}`).join(', ')}`);
  // Nudges: today's, with how many are ticked ("Protein shake 1/2 (10am, 4pm)"), and the names of the rest
  const nudges = s.fitness?.nudges || [];
  if (nudges.length) {
    const wd = (new Date(now).getDay() + 6) % 7;
    const today = nudges.filter((n) => !n.days?.length || n.days.includes(wd)).slice(0, 10);
    const k = S.dayKey(new Date(now));
    const hm = (t) => { const [h, mi] = t.split(':').map(Number); return `${h % 12 || 12}${mi ? `:${String(mi).padStart(2, '0')}` : ''}${h < 12 ? 'am' : 'pm'}`; };
    if (today.length) lines.push(`Nudges today (their reminders, ticked/total): ${today.map((n) => { const goal = Math.max(1, n.times?.length || 0); const done = Math.min(goal, n.log?.[k] || 0); return `${n.name} ${done >= goal ? 'done' : `${done}/${goal}`}${n.times?.length ? ` (${n.times.map(hm).join(', ')})` : ''}`; }).join('; ')}`);
    const other = nudges.filter((n) => !today.includes(n)).map((n) => n.name).slice(0, 10);
    if (other.length) lines.push(`Other nudges (not today): ${other.join(', ')}`);
  }
  const goals = (s.goals || []).filter((g) => !S.isGoalDone(g, s)).slice(0, 5);
  if (goals.length) lines.push(`Goals: ${goals.map((g) => g.name).join('; ')}`);
  if (s.reasons?.length) lines.push(`Their reasons for quitting: ${s.reasons.slice(0, 5).map((r) => (typeof r === 'string' ? r : r.text)).filter(Boolean).join('; ')}`);
  const soon = (s.events || []).filter((e) => !e.outcome && e.date >= S.dayKey(new Date(now))).slice(0, 2);
  if (soon.length) lines.push(`Tough days coming up: ${soon.map((e) => `${e.title} on ${S.fmtDate(e.date, { day: 'numeric', month: 'short' })}`).join('; ')}`);
  return lines.join('\n').slice(0, 4500);
}


/* ---------- messages left today ---------- */
// The server says how many messages are left after each reply. Kept for the day on this phone, so the
// "N left today" line (from 5 down) is there when Renu opens again, not only after a reply.
const LEFT_KEY = 'renuvia.renuLeft';
function noteLeft(n) { try { if (Number.isFinite(n)) localStorage.setItem(LEFT_KEY, JSON.stringify({ day: S.dayKey(), n })); } catch { /* blocked */ } }
function leftToday() { try { const v = JSON.parse(localStorage.getItem(LEFT_KEY) || 'null'); return v && v.day === S.dayKey() && Number.isFinite(v.n) ? v.n : null; } catch { return null; } }

/* ---------- chat history ---------- */
// After 10 minutes with no messages, Renu starts a new, empty chat and the old one goes into History
// (s.bot.history, newest first). An old chat can be opened and carried on: it becomes the chat again.
// Renu's saved notes ("Things Renu remembers") carry across every chat.
const IDLE = 10 * 60 * 1000;
const HISTORY_MAX = 30;
const HISTORY_CHARS = 200_000; // keeps your saved data well under the server's size limit
const lastActive = (b) => Math.max(b.chat[b.chat.length - 1]?.t || 0, b.activeAt || 0);
export const chatTitle = (chat) => (chat.find((m) => m.role === 'me')?.text || chat[0]?.text || 'Chat').replace(/\s+/g, ' ').trim().slice(0, 90);
// Inside S.update: put the current chat (and its summary) into History and start an empty one
function shelve(d) {
  const chat = d.bot.chat.filter((m) => !m.failed).map(({ sug, ...m }) => m);
  if (chat.length) {
    const h = { id: S.uid(), start: chat[0].t, end: chat[chat.length - 1].t, title: chatTitle(chat), chat, ...(d.bot.summary ? { summary: d.bot.summary } : {}) };
    let size = 0;
    d.bot.history = [h, ...(d.bot.history || [])].slice(0, HISTORY_MAX).filter((c) => c === h || (size += JSON.stringify(c).length) <= HISTORY_CHARS);
  }
  d.bot.chat = []; delete d.bot.summary; d.bot.activeAt = Date.now();
}
// Called when Renu's tab opens, when the app comes back, and before sending
export function freshIfIdle() {
  const b = S.getState().bot;
  if (busy || !b?.chat?.length || Date.now() - lastActive(b) < IDLE) return false;
  S.update(shelve);
  return true;
}
const newChat = () => { if (!busy) S.update(shelve); };
function resumeChat(id) {
  if (busy) return;
  S.update((d) => {
    const i = (d.bot.history || []).findIndex((c) => c.id === id);
    if (i < 0) return;
    const [c] = d.bot.history.splice(i, 1);
    shelve(d);
    d.bot.chat = c.chat;
    if (c.summary) d.bot.summary = c.summary;
  });
}
const deleteChat = (id) => S.update((d) => { d.bot.history = (d.bot.history || []).filter((c) => c.id !== id); });

/* ---------- sending ---------- */
let busy = false;
async function send(text, onState) {
  const t = text.trim().slice(0, MAX_LEN);
  if (!t || busy) return;
  freshIfIdle();
  busy = true; onState({ thinking: true, error: '' });
  const id = S.uid();
  S.update((d) => { d.bot.chat.push({ id, role: 'me', text: t, t: Date.now() }); d.bot.chat = d.bot.chat.slice(-KEEP); });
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
async function askAgain(id, onState, again = false, hint = '') {
  const s = S.getState();
  const { list, roll, rollUpto } = windowFor(s.bot.chat, s.bot.summary, id);
  const autos = (s.bot.memory || []).filter((m) => m.auto);
  const tidy = s.bot.learn !== false && (s.bot.memory || []).length >= MEMORY_MAX && autos.length >= 4 && !(Date.now() - (s.bot.tidyAt || 0) < DAY);
  // The reply arrives as it's written: show it growing (st.live), then save the finished one
  let live = '';
  const ctrl = new AbortController();
  // A redo is a new request (the server hands back a saved reply for a request id it has seen)
  const req = hint ? `${id}-r${S.uid().replace(/[^w]/g, '').slice(0, 8)}` : id;
  current = { id: req, ctrl };
  try {
    let r = null;
    let failed = null;
    let dropped = false;
    await A.stream('/bot/stream', { reqId: req, messages: list.map((m) => ({ role: m.role, text: hint && m.id === id ? `${m.text}

${hint}` : m.text })), context: s.bot.useData ? contextFor(s, Date.now(), await fitData().catch(() => null)) : '', botName: s.bot.name, library: await libraryText(),
      role: s.bot.role || '', touches: s.bot.touches || [], focus: s.bot.focus || [], memory: (s.bot.memory || []).map((m) => m.text), learn: s.bot.learn !== false,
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
      return await askAgain(id, onState, true, hint);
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
      d.bot.chat.push({ id: S.uid(), rid: req, ...(req !== id ? { of: id } : {}), role: 'bot', text: r.reply, t: Date.now(), ...(r.help && r.help !== 'none' ? { help: r.help } : {}),
        ...(r.suggestions?.length ? { sug: r.suggestions } : {}), ...(r.actions?.length ? { acts: r.actions } : {}),
        ...(learned.length ? { learned: learned.map((x) => ({ id: x.id, text: x.text })) } : {}) });
      d.bot.chat = d.bot.chat.slice(-KEEP);
    });
    if (r.reaction) haptic(10);
    noteLeft(r.left);
    onState({ thinking: false, live: '', error: '', upsell: false, topup: false, left: r.left });
    // Paid plans: refresh the meter, and a heads-up at 80% and 95% of the month's messages
    if (billingOn()) checkRenuWarnings();
  } catch (e) {
    // Stopped: keep what Renu had written so far, marked as stopped
    if (e.stopped) {
      S.update((d) => {
        const mine = d.bot.chat.find((m) => m.id === id);
        if (mine) delete mine.failed;
        if (live.trim()) d.bot.chat.push({ id: S.uid(), rid: req, ...(req !== id ? { of: id } : {}), role: 'bot', text: live.trim(), t: Date.now(), stopped: true });
        d.bot.chat = d.bot.chat.slice(-KEEP);
      });
      onState({ thinking: false, live: '', error: '' });
      return;
    }
    if (e.data?.tooYoung) S.update((d) => { d.bot.blocked = true; });
    S.update((d) => { const mine = d.bot.chat.find((m) => m.id === id); if (mine) mine.failed = true; });
    // Trial over, or this month's messages used: say so, with a way to choose a plan (not a dead end)
    const upsell = !!(e.data?.paywall || (e.data?.allowance && (e.data.plan === 'trial' || e.data.plan === 'base')));
    // On a paid plan with the messages used: 100 more for £2.49 straight away (no plan change needed)
    onState({ thinking: false, live: '', error: e.message, upsell, topup: !!e.data?.topup });
  } finally { busy = false; if (current?.id === req) current = null; }
}
// After a thumbs down with a reason: one more go at that reply, written differently. The old reply comes out of the
// chat and the new one takes its place. It counts as a message, like any reply.
const REDO = {
  long: ['Make It Shorter', '(Your last answer to this was too long for them. Answer again in one or two short sentences.)'],
  unhelpful: ['Try Another Way', '(They didn’t find your last answer to this helpful. Answer again with a different, more practical approach: one concrete thing to do.)'],
  wrong: ['Try Again', '(They said your last answer to this was wrong. Answer again carefully; if you aren’t sure, say so plainly and point them to the right place.)'],
  style: ['Say It Differently', '(Your last answer to this wasn’t their style. Answer again more simply and plainly, like a friend would.)'],
};
export function redoReply(m, onState) {
  const r = REDO[m.why];
  if (!r || busy || !m.rid) return;
  haptic(8);
  S.update((d) => { d.bot.chat = d.bot.chat.filter((x) => x.id !== m.id); });
  busy = true; onState({ thinking: true, error: '' });
  askAgain(m.of || m.rid, onState, false, r[1]);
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
  craving_mode: { icon: () => html`<${GoalIcon} g=${{ icon: 'waves' }} />`, c: '#5AC8FA', label: 'Ride it out' },
  breathe: { icon: () => html`<${Lungs} />`, c: '#5AC8FA', label: 'Start breathing' },
  log_craving: { icon: () => Icon.shield(), c: '#30D158', label: 'Log craving beaten', done: 'Logged' },
  check_in: { icon: () => Icon.checkin(), c: '#A26BFF', label: 'Check in now' },
  start_routine: { icon: () => Icon.dumbbell(), c: '#30D158', label: 'Start workout' },
  plan_ahead: { icon: () => Icon.calendar(), c: '#5E5CE6', label: 'Plan for it' },
  add_nudge: { icon: () => Icon.bell(), c: '#5AC8FA', label: 'Add nudge' },
  tick_nudge: { icon: () => Icon.check(), c: '#30D158', label: 'Tick it off', done: 'Ticked' },
};
// Nudges live in Fitness; their code loads when one of these buttons is tapped
const nudgesMod = () => import('../fitness/nudges.js');
function runAct(s, m, a, i) {
  haptic(10);
  if (a.type === 'craving_mode') openCravingMode();
  else if (a.type === 'breathe') openSos();
  else if (a.type === 'check_in') location.hash = '#checkin';
  else if (a.type === 'start_routine') { const r = findRoutine(s, a.name); if (r) startWorkout(r); else toast('That routine isn’t saved any more'); }
  else if (a.type === 'plan_ahead') openEvent({ title: a.name, emoji: '📅', date: a.date && a.date >= S.dayKey() ? a.date : S.dayKey(S.addDays(new Date(), 1)), trigger: '', plan: a.note || '' });
  else if (a.type === 'add_nudge') {
    // The form opens filled in: they check it and save (nothing is added without that)
    const days = a.note === 'weekdays' ? [0, 1, 2, 3, 4] : a.note === 'weekends' ? [5, 6] : [];
    nudgesMod().then((N) => N.openEditor(null, { name: a.name, icon: N.iconGuess(a.name), times: a.times || [], days }));
  } else if (a.type === 'tick_nudge') {
    nudgesMod().then((N) => {
      const n = N.findNudge(S.getState(), a.name);
      if (!n) { toast('That nudge isn’t saved any more'); return; }
      const { done, goal } = N.tick(n.id);
      markDone(m.id, i);
      toast(goal > 1 ? `${n.name}: ${done} of ${goal} today` : `${n.name} ticked off`);
    });
  } else if (a.type === 'log_craving') {
    const total = s.cravings.filter((c) => c.beaten).length + 1;
    S.update((d) => d.cravings.push({ id: S.uid(), t: Date.now(), quitIds: d.quits.map((q) => q.id), triggers: [], beaten: true, secs: 0 }));
    markDone(m.id, i);
    toast(`Craving beaten. That’s ${total}.`);
  }
}
function Actions({ s, m }) {
  const acts = (m.acts || []).map((a, i) => ({ a, i }));
  const hasNudge = (name) => (s.fitness.nudges || []).some((n) => n.name.trim().toLowerCase() === String(name || '').trim().toLowerCase());
  const buttons = acts.filter(({ a }) => a.type !== 'save_routine' && ACT_LOOK[a.type] && (a.type !== 'start_routine' || findRoutine(s, a.name)) && (a.type !== 'tick_nudge' || a.done || hasNudge(a.name)));
  const workouts = acts.filter(({ a }) => (a.type === 'save_routine' || a.type === 'add_to_routine') && a.exercises?.length);
  if (!buttons.length && !workouts.length) return null;
  return html`
    ${workouts.map(({ a, i }) => (a.type === 'add_to_routine' && (findRoutine(s, a.name) || a.done)
      ? html`<${AddCard} key=${i} s=${s} m=${m} a=${a} i=${i} />`
      : html`<${WorkoutCard} key=${i} s=${s} m=${m} a=${a} i=${i} />`))}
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
  return html`<div class="bot-wo ai-card">
    <div class="bwo-head"><span class="bwo-ic">${Icon.dumbbell()}</span>
      <div><b>${a.name}</b><small>${a.exercises.length} ${a.exercises.length === 1 ? 'exercise' : 'exercises'} · ${sets} sets</small></div></div>
    <ol class="bwo-list">${a.exercises.map((e, n) => html`<li key=${n}><span class="bwo-n">${n + 1}</span><span class="bwo-name">${nameOf(e.id)}</span><span class="bwo-sets">${e.sets} × ${repsText(e.reps) || '—'}</span></li>`)}</ol>
    <div class="bwo-btns">
      ${saved ? html`<span class="bwo-saved">${Icon.check()} Saved</span>` : html`<button class="bwo-save" onClick=${save}>Save as Routine</button>`}
      <button class="bwo-start" disabled=${!!s.fitness.active} onClick=${() => { haptic(12); startWorkout(asRoutine()); }}>Start Now</button>
    </div>
  </div>`;
}
// Renu's additions to one of your saved routines: only the new exercises, then Add to Routine. The routine keeps
// everything it had; these go on the end (any it already has are skipped).
const openRoutinePage = (id) => import('../fitness/routines.js').then((R) => R.openRoutine(id, (r) => startWorkout(r)));
function AddCard({ s, m, a, i }) {
  const [fit, setFit] = useState(null);
  useEffect(() => { fitData().then(setFit).catch(() => {}); }, []);
  const nameOf = (id) => (fit ? fit.exById(id, s).n : '…');
  const r = findRoutine(s, a.name);
  // Before adding: only the ones the routine doesn't have yet (after: what was suggested)
  const list = !a.done && r ? a.exercises.filter((e) => !r.ex.some((y) => y.x === e.id)) : a.exercises;
  const sets = list.reduce((n, e) => n + e.sets, 0);
  const add = () => {
    if (!r) return;
    haptic(15);
    let n = 0;
    S.update((d) => {
      const x = d.fitness.routines.find((y) => y.id === r.id);
      if (!x) return;
      for (const e of a.exercises) if (!x.ex.some((y) => y.x === e.id)) { x.ex.push({ x: e.id, sets: e.sets, reps: e.reps }); n++; }
    });
    markDone(m.id, i, { rid: r.id });
    toast(n ? `Added ${n} to ${r.name}` : `${r.name} already has these`);
  };
  return html`<div class="bot-wo bot-add ai-card">
    <div class="bwo-head"><span class="bwo-ic">${Icon.plus()}</span>
      <div><b>Add to ${r?.name || a.name}</b><small>${list.length ? `${list.length} new ${list.length === 1 ? 'exercise' : 'exercises'} · ${sets} sets` : `${r?.name || 'It'} already has these`}</small></div></div>
    <ol class="bwo-list">${list.map((e, n) => html`<li key=${n}><span class="bwo-n add">+</span><span class="bwo-name">${nameOf(e.id)}</span><span class="bwo-sets">${e.sets} × ${repsText(e.reps) || '—'}</span></li>`)}</ol>
    <div class="bwo-btns">
      ${a.done ? html`<span class="bwo-saved">${Icon.check()} Added</span>` : list.length > 0 && html`<button class="bwo-start" onClick=${add}>Add to Routine</button>`}
      ${r && html`<button class="bwo-save" onClick=${() => { haptic(); openRoutinePage(r.id); }}>Open Routine</button>`}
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

function Message({ s, m, onRetry, onRedo, look, last, editable, onEdit }) {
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
      ${m.vote === -1 && m.why && last && REDO[m.why] && html`<div class="bot-redo"><button class="bot-redo-btn" onClick=${() => onRedo(m)}>${Icon.refresh()} ${REDO[m.why][0]}</button></div>`}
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
const StopIc = () => html`<svg viewBox="0 0 24 24" class="ic"><rect x="6" y="6" width="12" height="12" rx="3" fill="currentColor"/></svg>`;
const Smile = () => html`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>`;
const Moon = () => html`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>`;

/* ---------- settings ---------- */
// Personality: who Renu is (one role card) and up to two touches, then focus, things it remembers, look and background.
// Only the ids are saved and sent; the server holds the words for each, so nobody can type in a personality.
export const ROLES = [
  { id: 'coach', l: 'Coach', d: 'Practical, next steps' },
  { id: 'friend', l: 'Friend', d: 'Warm and on your side' },
  { id: 'mentor', l: 'Mentor', d: 'Calm, big-picture' },
  { id: 'cheer', l: 'Cheerleader', d: 'Upbeat, celebrates wins' },
];
const TOUCHES = [
  { id: 'funny', l: 'Funny', d: 'Light, kind humour', icon: () => Smile() },
  { id: 'short', l: 'Short Answers', d: 'A few sentences', icon: () => Lines() },
  { id: 'tough', l: 'Tough Love', d: 'Holds you to your goals', icon: () => Icon.medal() },
  { id: 'science', l: 'Science-Backed', d: 'The why behind the advice', icon: () => Flask() },
];
const MAX_TOUCHES = 2;
const Lines = () => html`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 8h14M5 12h9M5 16h6"/></svg>`;
const Flask = () => html`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 3.5h5M10.5 3.5v5.5L5.5 18a2 2 0 0 0 1.8 2.8h9.4a2 2 0 0 0 1.8-2.8l-5-9V3.5"/><path d="M8 15h8"/></svg>`;
const FOCUS = [{ id: 'quitting', l: 'Quitting' }, { id: 'fitness', l: 'Fitness' }, { id: 'sleep', l: 'Sleep' }, { id: 'mood', l: 'Mood' }, { id: 'money', l: 'Money' }];
// A short sample of how Renu would answer "I'm craving" with this mix, so the effect is easy to see
function exampleReply(role, touches) {
  const has = (t) => touches.includes(t);
  const first = { coach: 'Right, let’s handle this. Ten slow breaths, then a glass of water.', friend: 'Ah, I get it, these are rough. Let’s breathe through it together.', mentor: 'This feeling is a wave. Breathe slowly and watch it rise and fall.', cheer: 'You’ve beaten every one so far, and you’ll beat this one too! Ten slow breaths.' }[role] || 'Let’s ride this out. Try ten slow breaths.';
  if (has('short')) return first;
  const why = has('science') ? ' Cravings usually peak within a few minutes, so slowing down gives this one time to pass.' : '';
  const push = has('tough') ? ' You made a promise to yourself. Keep it.' : '';
  const fun = has('funny') ? ' Your lungs are already writing you a thank-you note.' : '';
  return `${first}${why}${push}${fun}`;
}

// The Personality sheet, opened by tapping Renu's face (with its pencil) or the island (Renu's name itself is fixed)
export function openPersonality() { haptic(); openSheet((close) => html`<${PersonalitySheet} close=${close} />`, { tall: true }); }
function PersonalitySheet({ close }) {
  const [s, setS] = useState(S.getState());
  useEffect(() => S.subscribe(setS), []);
  return html`<${SheetBar} title="Personality" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body bot-psheet"><${Personality} s=${s} /></div>`;
}
function Personality({ s }) {
  const [memText, setMemText] = useState('');
  const b = s.bot;
  const touches = b.touches || [];
  const set = (patch) => { haptic(6); S.update((d) => Object.assign(d.bot, patch)); };
  const toggleTouch = (id) => {
    const on = touches.includes(id);
    if (!on && touches.length >= MAX_TOUCHES) { toast(`Pick up to ${MAX_TOUCHES}. Turn one off first.`); return; }
    set({ touches: on ? touches.filter((x) => x !== id) : [...touches, id] });
  };
  const addMemory = () => {
    const t = memText.trim().slice(0, 120);
    if (!t) return;
    haptic(10); S.update((d) => { d.bot.memory = [...(d.bot.memory || []), { id: S.uid(), text: t }].slice(-12); });
    setMemText('');
  };
  return html`<div class="bot-personality">
      <section class="group">
        <h2 class="group-h">Who ${b.name} is</h2>
        <div class="role-grid" role="radiogroup" aria-label=${`Who ${b.name} is`}>
          ${ROLES.map((r) => { const on = b.role === r.id; return html`<button key=${r.id} class="role-card ${on ? 'on' : ''}" role="radio" aria-checked=${on}
            onClick=${() => set({ role: on ? '' : r.id })}>
            <${BotAvatar} look=${b.look} size=${46} face=${r.id} />
            <b>${r.l}</b><small>${r.d}</small>
            ${on && html`<span class="role-tick">${Icon.check()}</span>`}
          </button>`; })}
        </div>
        <p class="group-f">Pick one, or none for ${b.name}’s usual self.</p>
      </section>

      <${Group} header="Touches" footer=${`Up to ${MAX_TOUCHES}. Safety and accuracy always come first, whatever you pick.`}>
        ${TOUCHES.map((t) => html`<${Row} key=${t.id} icon=${t.icon()} tint="#AEB6C6" title=${t.l} sub=${t.d}>
          <${Toggle} on=${touches.includes(t.id)} onChange=${() => toggleTouch(t.id)} label=${t.l} /></${Row}>`)}
        <div class="pad coach-example"><${BotAvatar} look=${b.look} size=${26} face=${b.role || ''} /><p>${exampleReply(b.role, touches)}</p></div>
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
      <${Group} header="Look">
        <div class="bot-looks">${LOOKS.map((l) => html`<button class="bot-look ${b.look === l.id ? 'on' : ''}" onClick=${() => set({ look: l.id })} aria-pressed=${b.look === l.id}>
          <${BotAvatar} look=${l.id} size=${48} /><small>${l.name}</small></button>`)}</div>
      </${Group}>

      <${Group} header="Personal" footer=${`${b.name} gets a short summary of your quits, cravings, check-ins, workouts and goals, so answers fit you. Turn it off to chat without it.`}>
        <${Row} icon=${Icon.sliders()} tint="#3B9BFF" title="Use my Renuvia data"><${Toggle} on=${b.useData} onChange=${(v) => set({ useData: v })} label="Use my Renuvia data" /></${Row}>
      </${Group}>
      <${Group}>
        <${Row} icon=${Icon.trash()} danger title="Clear chat" onClick=${() => confirmSheet({ title: 'Clear chat?', text: `This deletes your messages with ${b.name} on all your devices.`, confirm: 'Clear Chat', onConfirm: () => { S.update((d) => { d.bot.chat = []; delete d.bot.summary; }); toast('Chat cleared'); } })} />
        ${(b.history || []).length > 0 && html`<${Row} icon=${Icon.trash()} danger title="Delete chat history" onClick=${() => confirmSheet({ title: 'Delete chat history?', text: `This deletes all ${b.history.length} past chats on all your devices. Your current chat and the things ${b.name} remembers stay.`, confirm: 'Delete History', onConfirm: () => { S.update((d) => { d.bot.history = []; }); toast('History deleted'); } })} />`}
      </${Group}>
    </div>`;
}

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
// The keyboard: how tall it is (kb), and where the bottom of what you can see sits (vb, from the top of the page).
// iPhones send several resize events while the keyboard slides, and the page height (innerHeight) sometimes updates
// a moment late, so a reading could stick with an old height. Everything is read again after each event and once
// more shortly after, and the message box is placed from vb (visual viewport only), which doesn't need innerHeight.
function useKeyboard() {
  const [k, setK] = useState({ kb: 0, vb: 0 });
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return undefined;
    const read = () => setK((o) => {
      const kb = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
      const vb = Math.round(vv.offsetTop + vv.height);
      return o.kb === kb && o.vb === vb ? o : { kb, vb };
    });
    let t1, t2;
    const on = () => { read(); clearTimeout(t1); clearTimeout(t2); t1 = setTimeout(read, 120); t2 = setTimeout(read, 450); };
    vv.addEventListener('resize', on); vv.addEventListener('scroll', on);
    window.addEventListener('resize', on); window.addEventListener('focusin', on); window.addEventListener('focusout', on);
    read();
    return () => {
      clearTimeout(t1); clearTimeout(t2);
      vv.removeEventListener('resize', on); vv.removeEventListener('scroll', on);
      window.removeEventListener('resize', on); window.removeEventListener('focusin', on); window.removeEventListener('focusout', on);
    };
  }, []);
  const kb = k.kb > 80 ? k.kb : 0;
  useEffect(() => { document.documentElement.classList.toggle('kb-open', kb > 0); return () => document.documentElement.classList.remove('kb-open'); }, [kb > 0]);
  return { kb, vb: k.vb };
}

// The line under Bot's name: what it's doing right now
// Only when something is happening (otherwise just the name)
const statusFor = (thinking) => (thinking ? 'Thinking…' : !navigator.onLine ? 'Offline' : '');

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
  { open: () => openCravingMode(), t: 'I’m craving', sub: 'Ride it out together', icon: () => html`<${GoalIcon} g=${{ icon: 'waves' }} />`, c: '#5AC8FA' },
  { q: 'Plan a workout for me', t: 'Plan a workout', sub: 'Fits your routines', icon: () => Icon.dumbbell(), c: '#30D158' },
  { q: 'How am I doing?', t: 'How am I doing?', sub: 'A look at your week', icon: () => Icon.progress(), c: '#3B9BFF' },
  { q: 'Tips for sleeping better', t: 'Sleep better', sub: 'Simple tips tonight', icon: () => html`<${Moon} />`, c: '#A26BFF' },
];
function Welcome({ s, name, onAsk }) {
  const first = A.getSession()?.user?.firstName;
  const top = s.quits[0]; // the first quit in their list
  const days = top ? Math.floor(S.quitElapsed(top) / DAY) : null;
  const checked = !!s.checkins[S.dayKey()]?.mood;
  const weekFrom = S.weekStart(new Date()).getTime();
  const wos = (s.fitness?.workouts || []).filter((w) => w.end && new Date(w.end).getTime() >= weekFrom).length;
  return html`<div class="bot-welcome">
    <h2>Hi${first ? ` ${first}` : ''}</h2>
    <p>I’m ${name}. Ask me anything about cravings, training, sleep or habits.</p>
    <div class="bot-today">
      ${top && html`<div><b>${days}</b><small>${days === 1 ? 'Day' : 'Days'} ${top.label} Free</small></div>`}
      <div><b class=${checked ? 'ok' : ''}>${checked ? 'Done' : 'Not yet'}</b><small>Check-in today</small></div>
      <div><b>${wos}</b><small>${wos === 1 ? 'Workout' : 'Workouts'} this week</small></div>
    </div>
    <div class="bot-starts">${STARTS.map((x) => html`<button class="bot-start" style=${`--c:${x.c}`} onClick=${() => (x.open ? x.open() : onAsk(x.q))}>
      <span class="bs-ic">${x.icon()}</span><b>${x.t}</b><small>${x.sub}</small></button>`)}</div>
  </div>`;
}

/* ---------- History: past chats, newest first; open one to read it, then carry on or delete it ---------- */
const whenText = (t) => {
  const d = new Date(t); const today = S.dayKey(new Date()); const k = S.dayKey(d);
  const time = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  if (k === today) return `Today, ${time}`;
  if (k === S.dayKey(S.addDays(new Date(), -1))) return `Yesterday, ${time}`;
  return `${S.fmtDate(d, { weekday: 'short', day: 'numeric', month: 'short' })}, ${time}`;
};
function History({ s, onBack }) {
  const b = s.bot;
  const [open, setOpen] = useState(null);
  const list = b.history || [];
  const c = open && list.find((x) => x.id === open);
  if (c) {
    const goOn = () => { haptic(10); resumeChat(c.id); onBack(); };
    const del = () => confirmSheet({ title: 'Delete this chat?', text: `It comes out of your history on all your devices. Things ${b.name} remembers stay.`, confirm: 'Delete Chat',
      onConfirm: () => { deleteChat(c.id); setOpen(null); toast('Chat deleted'); } });
    return html`<div class="bot-hist">
      <button class="link bot-hist-back" onClick=${() => { haptic(); setOpen(null); }}>${Icon.chevron()} All chats</button>
      <p class="bot-hist-when">${whenText(c.start)}</p>
      <div class="bot-chat read">
        ${c.chat.map((m) => (m.role === 'me'
          ? html`<div class="bot-msg me" key=${m.id}><div class="bot-col"><div class="bot-bubble">${m.text}</div></div></div>`
          : html`<div class="bot-msg bot" key=${m.id}><${BotAvatar} look=${b.look} size=${30} /><div class="bot-col"><div class="bot-text"><${Rich} text=${m.text} /></div></div></div>`))}
      </div>
      <button class="btn block big bot-hist-go" onClick=${goOn}>Continue This Chat</button>
      <button class="fx-discard" onClick=${del}>Delete Chat</button>
    </div>`;
  }
  return html`<div class="bot-hist">
    ${b.chat.length > 0 && html`<button class="btn block bot-hist-go" onClick=${() => { haptic(10); newChat(); onBack(); }}>${Icon.plus()} New Chat</button>`}
    ${list.length ? html`<${Group} footer=${`A new chat starts after 10 minutes away. ${b.name} still remembers what’s in Personality, in every chat.`}>
      ${list.map((x) => html`<button class="row tap bot-hist-row" key=${x.id} onClick=${() => { haptic(); setOpen(x.id); window.scrollTo(0, 0); }}>
        <span class="row-main"><span class="row-title">${x.title}</span><span class="row-sub">${whenText(x.start)} · ${x.chat.length} ${x.chat.length === 1 ? 'message' : 'messages'}</span></span>
        <span class="row-chev">${Icon.chevron()}</span></button>`)}
    <//>` : html`<p class="bot-hist-none">No past chats yet. When you come back after 10 minutes, ${b.name} starts a new chat and the old one is kept here.</p>`}
  </div>`;
}

export function Bot({ s }) {
  const b = s.bot;
  const bill = useBilling(); // paid plans: the Renu meter (null before they start)
  const [st, setSt] = useState(() => ({ thinking: busy, error: '', left: leftToday() }));
  // "Set it up with Renu" (Nudges) opens the chat with the start of a message ready to finish
  const [text, setText] = useState(() => { try { const d = sessionStorage.getItem('renuDraft') || ''; sessionStorage.removeItem('renuDraft'); return d; } catch { return ''; } });
  const { kb, vb } = useKeyboard();
  const [typing, setTyping] = useState(false);
  // While you're in the message box the tab bar hides (html.typing). Only focus and blur change this: the keyboard
  // check used to clear it too, so on some opens the tab bar came back over the box.
  useEffect(() => { document.documentElement.classList.toggle('typing', typing); }, [typing]);
  useEffect(() => () => document.documentElement.classList.remove('typing'), []);
  const formRef = useRef(null);
  // 'Free Up Space' (datafull.js) opens Renu straight on History
  const [page, setPage] = useState(() => { let p = ''; try { p = sessionStorage.getItem('renuPage') || ''; sessionStorage.removeItem('renuPage'); } catch { /* blocked */ } return p === 'history' ? 'history' : 'chat'; });
  const end = useRef(null);
  const box = useRef(null);
  const age = S.ageOf(s.profile);
  const soon = !renuOpen();
  const blocked = soon || b.blocked || (age != null && age < 18);
  const count = b.chat.length;
  const onState = (x) => setSt((o) => ({ ...o, ...x }));
  // Away 10 minutes or more: start a new chat (the old one goes into History). Checked when the tab opens and when the app comes back.
  useEffect(() => {
    freshIfIdle();
    const back = () => { if (document.visibilityState === 'visible') freshIfIdle(); };
    document.addEventListener('visibilitychange', back);
    return () => document.removeEventListener('visibilitychange', back);
  }, []);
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
  }, [kb, typing]);
  // A tapped suggestion that's an app shortcut opens that screen without asking Renu (saves a message);
  // anything typed always goes to Renu
  const ask = (q) => send(q, onState);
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
  const status = statusFor(st.thinking);
  // Renu's follow-up ideas for its latest reply sit just above the message box, only while you're at the
  // bottom of the chat: scrolling up to read older messages hides them, coming back down shows them again
  const atEnd = useAtEnd();
  const lastMsg = b.chat[b.chat.length - 1];
  const sugs = !st.thinking && !blocked && b.agreedAt && lastMsg?.role === 'bot' && lastMsg.sug?.length ? lastMsg.sug : [];

  // Under Renu's name: Chat or History. Tapping Renu's face (it has a pencil) or the island opens the Personality sheet
  const canPick = !blocked && !!b.agreedAt;
  const show = (p) => { if (p === page) return; haptic(); setPage(p); window.scrollTo(0, 0); };
  const head = html`<header class="bot-head">
    <span class="bot-aura float ${st.thinking ? 'busy' : ''}" role=${canPick ? 'button' : undefined} tabindex=${canPick ? 0 : undefined} aria-label=${canPick ? `Customise ${b.name}'s personality` : undefined} onClick=${() => canPick && openPersonality()}><${BotAvatar} look=${b.look} size=${64} thinking=${st.thinking} alive />${canPick && html`<span class="bot-face-edit" aria-hidden="true">${Icon.pencil()}</span>`}</span>
    <div class="bot-who island ${st.thinking ? 'busy' : ''} ${canPick ? 'tappable' : ''}" key=${status} role=${canPick ? 'button' : undefined} tabindex=${canPick ? 0 : undefined} onClick=${() => canPick && openPersonality()}>
      <div class="bot-name">${b.name}</div>
      ${status && html`<div class="bot-status ${st.thinking ? 'busy' : status === 'Offline' ? 'off' : ''}" role="status"><i class="island-dot" aria-hidden="true"></i>${status}</div>`}
    </div>
    ${canPick && html`<div class="bot-pages" role="tablist" aria-label=${`${b.name} pages`}>
      ${[['history', 'History'], ['chat', 'Chat']].map(([id, l]) => html`<button key=${id} role="tab" aria-selected=${page === id} class=${page === id ? 'on' : ''} onClick=${() => show(id)}>${l}</button>`)}
    </div>`}
    ${billingOn() && !blocked && !soon && bill && html`<button class="bot-plan-pill" aria-label=${bill.state === 'active' ? 'Your plan: top-ups, change plan, card and receipts' : 'See plans'}
      onClick=${() => { haptic(); (bill.state === 'active' ? openSubscription : openPricing)(); }}>${lineIcon('sparkles')}<span>${bill.state === 'active' ? 'Plan' : 'Plans'}</span></button>`}
  </header>`;

  let body;
  if (soon) {
    body = html`<div class="bot-intro bot-soon"><h2>${b.name} is coming soon</h2>
      <p>Your AI coach for cravings, training, sleep and habits is nearly ready. We’re testing it before everyone gets it.</p>
      <p>Everything else in Renuvia works as normal, and Craving SOS is always there when you need it.</p></div>`;
  } else if (blocked) {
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
  } else if (page === 'history') {
    body = html`<${History} s=${s} onBack=${() => show('chat')} />`;
  } else {
    const lastId = b.chat[b.chat.length - 1]?.id;
    const lastMineId = [...b.chat].reverse().find((m) => m.role === 'me')?.id;
    body = html`<div class="bot-chat">
      ${!count && html`<${Welcome} s=${s} name=${b.name} onAsk=${ask} />`}
      ${b.chat.map((m) => html`<${Message} key=${m.id} s=${s} m=${m} look=${b.look} onRetry=${retry} onRedo=${(x) => redoReply(x, onState)} last=${m.id === lastId && !st.thinking}
        editable=${m.id === lastMineId && !st.thinking} onEdit=${edit} />`)}
      ${st.thinking && html`<div class="bot-msg bot"><${BotAvatar} look=${b.look} size=${30} thinking /><div class="bot-col">${st.live
        ? html`<div class="bot-text live" aria-live="polite"><${Rich} text=${st.live} /></div>`
        : html`<div class="bot-typing" aria-label="Typing"><i></i><i></i><i></i></div>`}</div></div>`}
      ${st.error && html`<p class="bot-err">${st.error}</p>`}
      ${st.error && (st.upsell || st.topup) && html`<div class="bot-upsells">
        ${st.topup && html`<button class="btn btn-tinted bot-upsell" onClick=${buyTopup}>Get 100 More · ${TOPUP_PRICE}</button>`}
        ${st.upsell && html`<button class=${`btn ${st.topup ? 'bill-glass-btn' : 'btn-tinted'} bot-upsell`} onClick=${openPricing}>${bill?.state === 'active' ? 'See Renuvia Plus' : 'See Plans'}</button>`}
      </div>`}
      ${billingOn()
        // The message count, as a button: on a plan it opens your plan; on a trial (or once it's ended) it offers the plans
        ? bill && (bill.state === 'active' ? bill.renu?.allowance > 0 && html`<button class=${`bot-note bot-note-btn ${bill.renu.used / bill.renu.allowance >= 0.8 ? 'warn' : ''}`} onClick=${openSubscription}>${meterText(bill)}</button>`
          : html`<button class=${`bot-note bot-note-btn bot-plans ${bill.renu?.allowance && bill.renu.used / bill.renu.allowance >= 0.8 ? 'warn' : ''}`} onClick=${() => { haptic(); openPricing(); }}>${bill.state === 'trial' && bill.renu?.allowance ? meterText(bill) : 'Your trial has ended'} · <b>See Plans</b></button>`)
        : st.left != null && st.left <= 5 && html`<p class="bot-note">${st.left ? `${st.left} ${st.left === 1 ? 'message' : 'messages'} left today` : 'That’s today’s messages used. Renu’s back tomorrow.'}</p>`}
      <div ref=${end} class="bot-end ${sugs.length ? 'with-sugs' : ''}"></div>
    </div>`;
  }

  const canType = !blocked && !!b.agreedAt && page === 'chat';
  return html`<div class=${`bot-page ${st.thinking ? 'thinking' : ''}`}>
    <div class="bot-bg" style=${bgStyle('night')} aria-hidden="true"><i class="glow g1"></i><i class="glow g2"></i><i class="glow g3"></i><i class="glow g4"></i></div>
    ${head}
    ${body}
    ${canType && html`<form ref=${formRef} class=${`bot-compose ${st.thinking ? 'thinking' : ''}`} style=${(typing || kb) && vb ? `top:${Math.max(8, vb - (formRef.current?.offsetHeight || 64) - 8)}px;bottom:auto` : ''} onSubmit=${(e) => { e.preventDefault(); go(); }}>
      ${sugs.length > 0 && html`<div class=${`bot-sugs dock ${atEnd ? "" : "away"}`} key=${lastMsg.id} aria-hidden=${!atEnd}>${sugs.map((q) => html`<button type="button" class="bot-sug" onClick=${() => tapSuggestion(q)}>${q}</button>`)}</div>`}
      <div class="bot-field">
        <textarea ref=${box} rows="1" onFocus=${() => { setTyping(true); setTimeout(() => end.current?.scrollIntoView({ block: 'end' }), 350); }} onBlur=${() => setTyping(false)} maxlength=${MAX_LEN} placeholder=${`Talk to ${b.name}`} value=${text} aria-label=${`Talk to ${b.name}`}
          onInput=${(e) => { setText(e.target.value); e.target.style.height = ''; e.target.style.height = Math.min(120, e.target.scrollHeight) + 'px'; }}
          onKeyDown=${(e) => { if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) { e.preventDefault(); go(); } }}></textarea>
        ${st.thinking ? html`<button class="bot-send stop" type="button" onClick=${stopReply} aria-label="Stop">${StopIc()}</button>`
          : html`<button class="bot-send" type="submit" disabled=${!text.trim()} aria-label="Send"><svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>`}
      </div>
    </form>`}
  </div>`;
}
