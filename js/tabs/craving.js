// Craving mode: ride out a craving with Renu. A calm full-height screen: Renu breathes with you (in 4, hold 4,
// out 6, the same rhythm as Craving SOS), a ring counts down 10 minutes, and a short line from Renu changes
// every half minute. Say "It's passed" any time; at the end Renu asks how it went. It's logged like an SOS
// craving, and Renu leaves a note in your chat so the conversation can carry on from there.
import { useState, useEffect, useRef } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import * as A from '../api.js';
import { html, haptic, useNow, openSheet, SheetBar, Group, Icon } from '../ui.js';
import { TRIGGERS } from '../content.js';
import { DAY } from '../shared.js';
import { BotAvatar, bgStyle } from './bot.js';
import { useBreathVoice, breathVoiceOn } from '../sos.js';
import { canSpeak, unlockSpeech, hush } from '../voice.js';

export const CRAVING_SECS = 600;
const LINE_SECS = 30;

export function openCravingMode() {
  haptic(12);
  openSheet((close) => html`<${CravingMode} close=${close} />`, { tall: true });
}

// What Renu says while you wait: some from your own data, some simple things to try. Shuffled a little each time.
function linesFor(s) {
  const top = [...s.quits].sort((a, b) => S.quitElapsed(b) - S.quitElapsed(a))[0];
  const days = top ? Math.floor(S.quitElapsed(top) / DAY) : 0;
  const saved = s.quits.reduce((a, q) => a + S.savedFor(q, S.quitElapsed(q)), 0);
  const beaten = s.cravings.filter((c) => c.beaten).length;
  const reasons = (s.reasons || []).map((r) => (typeof r === 'string' ? r : r.text)).filter(Boolean);
  const personal = [
    top && days > 0 && `${days} ${days === 1 ? 'day' : 'days'} ${top.label} free. This craving doesn’t get to decide what happens next.`,
    reasons[0] && `You told me why you’re doing this: “${reasons[0]}”`,
    saved >= 1 && `You’ve saved ${S.money(saved, 0)} so far. That’s yours to keep.`,
    beaten > 0 && `You’ve beaten ${beaten} ${beaten === 1 ? 'craving' : 'cravings'} before. This is one more.`,
    reasons[1] && `Remember: “${reasons[1]}”`,
  ].filter(Boolean);
  const general = [
    'Try a glass of cold water, slowly.',
    'Notice where you feel it in your body. Just notice it, without acting on it.',
    'Cravings come in waves. You don’t have to fight it, just let it pass by.',
    'If you can, stand up and move: a walk to the window, a stretch, anything.',
    'Text someone. You don’t have to mention the craving.',
    'It’s already weaker than when you started. Keep going.',
    'Unclench your jaw. Drop your shoulders. Breathe out slowly.',
  ].sort(() => Math.random() - 0.5);
  const out = ['I’m here. Cravings peak and pass, usually within a few minutes. Let’s breathe through this one together.', 'Follow me: breathe in as I grow, hold, then breathe out slowly as I shrink.'];
  for (let i = 0; i < Math.max(personal.length, general.length); i++) {
    if (personal[i]) out.push(personal[i]);
    if (general[i]) out.push(general[i]);
  }
  return out;
}

const PHASES = ['Breathe in', 'Hold', 'Breathe out'];
function breath(el) {
  const c = el % 14;
  if (c < 4) return { phase: 0, scale: 0.8 + 0.2 * (c / 4) };
  if (c < 8) return { phase: 1, scale: 1 };
  return { phase: 2, scale: 1 - 0.2 * ((c - 8) / 6) };
}
const clock = (secs) => `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;

function CravingMode({ close }) {
  const [s] = useState(S.getState());
  const b = s.bot;
  const [t0, setT0] = useState(Date.now());
  const [total, setTotal] = useState(CRAVING_SECS);
  const [started] = useState(Date.now());
  const [step, setStep] = useState('ride'); // ride → ask (time's up) → won | slip
  const [triggers, setTriggers] = useState([]);
  const [lines] = useState(() => linesFor(s));
  const now = useNow(200);
  const el = (now - t0) / 1000;
  const left = Math.max(0, Math.ceil(total - el));
  const { phase, scale } = breath((now - started) / 1000);
  const line = left <= 60 && step === 'ride' ? 'Last minute. You’ve done the hard part.' : lines[Math.floor(el / LINE_SECS) % lines.length];

  // Renu talks you through the breathing (remembered with Craving SOS's setting)
  const [talk, setTalk] = useState(() => canSpeak() && breathVoiceOn());
  useBreathVoice(talk && step === 'ride', (now - started) / 1000);
  const toggleTalk = () => { haptic(8); const v = !talk; if (v) unlockSpeech(); else hush(); try { localStorage.setItem('renuvia.breathVoice', v ? '1' : '0'); } catch { /* private mode */ } setTalk(v); };
  const lastPhase = useRef(phase);
  useEffect(() => { if (step === 'ride' && lastPhase.current !== phase) { lastPhase.current = phase; haptic(phase === 0 ? 12 : 6); } }, [phase]);
  useEffect(() => { A.sosPulse('open').catch(() => {}); }, []);
  useEffect(() => { if (step === 'ride' && left === 0) { haptic(20); setStep('ask'); } }, [left === 0]);

  const secs = () => Math.round((Date.now() - started) / 1000);
  const finish = (beaten) => { haptic(15); if (beaten) A.sosPulse('beaten').catch(() => {}); setStep(beaten ? 'won' : 'slip'); };
  const more = () => { haptic(10); setT0(Date.now()); setTotal(300); setStep('ride'); };
  // Save the craving, and leave a note from Renu in the chat (written here, so no message is used up)
  const save = (beaten, talk) => {
    const n = s.cravings.filter((c) => c.beaten).length + (beaten ? 1 : 0);
    const mins = Math.max(1, Math.round(secs() / 60));
    S.update((d) => {
      d.cravings.push({ id: S.uid(), t: Date.now(), quitIds: d.quits.map((q) => q.id), triggers, beaten, secs: secs() });
      d.bot.chat.push(beaten
        ? { id: S.uid(), role: 'bot', text: `You rode out a craving in ${mins} ${mins === 1 ? 'minute' : 'minutes'}. That’s **${n}** beaten 🛡️`, t: Date.now(), sug: ['What else helps with cravings?', 'Why do cravings pass?'] }
        : { id: S.uid(), role: 'bot', text: 'Thanks for being honest with me. One slip doesn’t undo the work you’ve put in. Want to talk about what happened, or plan for next time?', t: Date.now(), sug: ['Help me plan for next time', 'What set it off?'] });
      d.bot.chat = d.bot.chat.slice(-80);
    });
    close();
    if (talk) location.hash = '#bot';
  };
  const toggle = (t) => { haptic(); setTriggers((x) => (x.includes(t) ? x.filter((y) => y !== t) : [...x, t])); };

  const R = 118;
  const C = 2 * Math.PI * R;
  let body;
  if (step === 'ride' || step === 'ask') {
    body = html`<div class="cm-ride">
      <div class="cm-orb" aria-hidden="true">
        <svg class="cm-ring" viewBox="0 0 260 260"><circle cx="130" cy="130" r=${R} class="cm-track" />
          <circle cx="130" cy="130" r=${R} class="cm-prog" stroke-dasharray=${C} stroke-dashoffset=${C * (1 - left / total)} /></svg>
        <span class="cm-av" style=${`transform:scale(${step === 'ask' ? 1 : scale})`}><${BotAvatar} look=${b.look} size=${150} alive /></span>
      </div>
      ${step === 'ride' ? html`
        <div class="cm-phase" role="status">${PHASES[phase]}</div>
        <div class="cm-left">${clock(left)} left</div>
        <p class="cm-line" key=${line}>${line}</p>
        ${canSpeak() && html`<button class=${`cm-voice ${talk ? "on" : ""}`} aria-pressed=${talk} onClick=${toggleTalk}>${Icon.headphones()} ${talk ? "Voice On" : "Talk Me Through It"}</button>`}
        <div class="cm-btns">
          <button class="btn btn-primary block big" onClick=${() => finish(true)}>${Icon.check()} It’s Passed</button>
          <button class="btn btn-plain block" onClick=${() => finish(false)}>I Didn’t Make It</button>
        </div>` : html`
        <h2 class="cm-q">Ten minutes done. How’s the craving?</h2>
        <div class="cm-btns">
          <button class="btn btn-primary block big" onClick=${() => finish(true)}>${Icon.check()} It’s Passed</button>
          <button class="btn btn-tinted block" onClick=${more}>Still There: Five More Minutes</button>
          <button class="btn btn-plain block" onClick=${() => finish(false)}>I Didn’t Make It</button>
        </div>`}
    </div>`;
  } else {
    const won = step === 'won';
    body = html`<div class="cm-done">
      <div class="cm-done-e">${won ? '🛡️' : '🤝'}</div>
      <h2>${won ? 'You rode it out.' : 'That’s okay.'}</h2>
      <p>${won ? 'Every craving you beat makes the next one a little weaker.' : 'Most people who quit for good slipped along the way. What matters is the next choice.'}</p>
      ${s.quits.length > 0 && !won && html`<p class="cm-small">To restart a counter, open that quit from Home.</p>`}
      <${Group} header="What set it off?" footer="Optional. Progress shows your most common triggers.">
        <div class="chip-row">${TRIGGERS.map((t) => html`<button key=${t} class="chip ${triggers.includes(t) ? 'on' : ''}" style="--c:#3B9BFF" onClick=${() => toggle(t)}>${t}</button>`)}</div>
      <//>
      <div class="cm-btns">
        <button class="btn btn-primary block big" onClick=${() => save(won, false)}>Done</button>
        <button class="btn btn-plain block" onClick=${() => save(won, true)}>Talk It Through with ${b.name}</button>
      </div>
    </div>`;
  }
  return html`<div class="cm" style=${bgStyle(b.bg)}>
    <${SheetBar} title=${`Craving mode`} left=${html`<button class="link" onClick=${close}>Close</button>`} />
    <div class="sheet-body cm-body">${body}</div>
  </div>`;
}
