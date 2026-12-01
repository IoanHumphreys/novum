// Craving SOS (guided breathing and distractions) and My reasons.
import { useState, useEffect, useRef } from '../vendor/preact-htm.js';
import * as S from './store.js';
import { html, haptic, useNow, Icon, openSheet, SheetBar, Toggle, Group, toast, lazy } from './ui.js';
import { TRIGGERS, DISTRACTIONS, REASON_IDEAS } from './content.js';
import { DAY, pad2, fmtLeft, milestoneInfo } from './shared.js';
import * as A from './api.js';
import { CHEER_KINDS } from './content.js';
import { useBuddies } from './social.js';
import { Avatar } from './profile.js';
import { SosPlan } from './plans.js';
import { sosLetter, openLetter } from './letters.js';
import { canSpeak, say, hush, unlockSpeech, breathCue, keepAwake } from './voice.js';

// "Talk me through it": the breathing said aloud (in your headphones or glasses if they're connected). Remembered on
// this phone. Asking Renu out loud to "start breathing" turns it on for that time.
const TALK_KEY = 'renuvia.breathVoice';
export const breathVoiceOn = () => { try { return localStorage.getItem(TALK_KEY) === '1' || sessionStorage.getItem(TALK_KEY) === '1'; } catch { return false; } };
export function talkBreathingOnce() { try { sessionStorage.setItem(TALK_KEY, '1'); } catch { /* private mode */ } }
// Says the cue for this second of the breathing cycle (once per second), while `on`
export function useBreathVoice(on, elapsedSecs) {
  const last = useRef(-1);
  const sec = Math.floor(elapsedSecs);
  useEffect(() => {
    if (!on || sec === last.current) return;
    last.current = sec;
    const cue = breathCue(sec);
    if (cue) say(cue, { interrupt: true, rate: cue.length > 12 ? 0.95 : 0.9 });
  }, [on, sec]);
  useEffect(() => { if (!on) return undefined; keepAwake(true); return () => { hush(); keepAwake(false); }; }, [on]);
}

// The puzzle's code loads the first time someone opens it (it's cached for offline use either way)
const FlowGame = lazy(() => import('./game.js'), 'FlowGame', () => html`<div class="lazy-wait" role="status">Loading the puzzle…</div>`);

/* ============ CRAVING SOS ============ */
export const SOS_SECS = 300;

export const BREATH = ['Breathe in', 'Hold', 'Breathe out']; // 4s, 4s, 6s = 14s cycle

export function SosButton({ compact }) {
  return html`<button class="sos tap ${compact ? 'compact' : ''}" onClick=${openSos}>
    <span class="sos-ic">🫁</span>
    <span class="row-main"><span class="sos-t">Craving? Tap here</span>
      ${!compact && html`<span class="sos-s">Breathe through it for 5 minutes. It will pass.</span>`}</span>
    <span class="row-chev">${Icon.chevron()}</span>
  </button>`;
}

export function openSos() { openSheet((close) => html`<${Sos} close=${close} />`, { tall: true }); }

export function Sos({ close }) {
  const s = S.getState();
  const [t0] = useState(Date.now());
  const now = useNow(250);
  const [step, setStep] = useState('ride');
  const [mode, setMode] = useState('breathe'); // or 'game'
  const [beaten, setBeaten] = useState(true);
  const [quitIds, setQuitIds] = useState(s.quits.map((q) => q.id));
  const [triggers, setTriggers] = useState([]);
  const [restart, setRestart] = useState([]);
  const [secs, setSecs] = useState(0);
  const [talk, setTalk] = useState(() => canSpeak() && breathVoiceOn());
  const el = (now - t0) / 1000;
  const left = Math.max(0, SOS_SECS - Math.floor(el));
  const cyc = el % 14;
  const phase = cyc < 4 ? 0 : cyc < 8 ? 1 : 2;
  const lastPhase = useRef(phase);
  useEffect(() => { if (step === 'ride' && lastPhase.current !== phase) { lastPhase.current = phase; haptic(phase === 0 ? 12 : 6); } }, [phase]);
  useBreathVoice(talk && step === 'ride' && mode === 'breathe' && left > 0, el);
  const toggleTalk = () => {
    const v = !talk;
    if (v) unlockSpeech(); else hush();
    try { localStorage.setItem(TALK_KEY, v ? '1' : '0'); sessionStorage.removeItem(TALK_KEY); } catch { /* private mode */ }
    setTalk(v);
  };

  // Cards that rotate under the breathing circle
  const [cards] = useState(() => {
    const sel = s.quits;
    const saved = sel.reduce((a, q) => a + S.savedFor(q, S.quitElapsed(q)), 0);
    const tips = [...DISTRACTIONS].sort(() => Math.random() - 0.5).slice(0, 4);
    const reasons = s.reasons.map((r) => ({ k: 'Your reason', e: '💙', t: r.text }));
    const others = [{ k: 'Money saved', e: '💷', t: `${S.money(saved)} so far. This craving wants to take that back.` }];
    sel.forEach((q) => {
      const d = S.quitElapsed(q) / DAY;
      const mi = milestoneInfo(d);
      others.push({ k: `${q.label} free`, e: q.emoji, t: `${Math.floor(d)} days in.${mi.next ? ` ${mi.next.label} in ${fmtLeft(mi.next.days - d)}. Don’t reset the clock for five minutes of nothing.` : ''}` });
    });
    tips.forEach((x) => others.push({ k: 'Try this now', e: x.e, t: x.t }));
    // alternate: reason, other, reason, other…
    const out = [];
    for (let i = 0; i < Math.max(reasons.length, others.length); i++) {
      if (reasons[i]) out.push(reasons[i]);
      if (others[i]) out.push(others[i]);
    }
    return out;
  });
  const card = cards[Math.floor(el / 9) % cards.length];

  // "You're not alone": an anonymous count of people riding out cravings (no names, nothing about you)
  const [pulse, setPulse] = useState(null);
  useEffect(() => { A.sosPulse('open').then(setPulse).catch(() => {}); }, []);
  // The round shortcuts under the card: which one is open, the letter to offer, asking buddies
  const [tool, setTool] = useState('');
  const [letter] = useState(() => sosLetter(s));
  const ask = useSosAsk();
  const finish = (b) => { haptic(15); setBeaten(b); setSecs(Math.round(el)); setStep('log'); if (b) A.sosPulse('beaten').catch(() => {}); };
  const toggleIn = (list, set, v) => { haptic(); set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]); };
  const save = () => {
    const total = s.cravings.filter((c) => c.beaten).length + (beaten ? 1 : 0);
    S.update((d) => d.cravings.push({ id: S.uid(), t: Date.now(), quitIds, triggers, beaten, secs }));
    restart.forEach((id) => S.restartQuit(id));
    close();
    toast(beaten ? `Craving beaten. That’s ${total} 🛡️` : restart.length ? 'Counter restarted. Go again.' : 'Logged. Keep going.');
  };

  if (step === 'log') {
    return html`
      <${SheetBar} title=${beaten ? 'Craving beaten' : 'That’s okay'} right=${html`<button class="link b" onClick=${save}>Save</button>`} />
      <div class="sheet-body">
        <div class="sos-done">
          <div class="sos-done-e">${beaten ? '🛡️' : '🤝'}</div>
          <h2>${beaten ? 'You rode it out.' : 'One slip doesn’t undo the work.'}</h2>
          <p class="muted">${beaten
            ? `${secs < 60 ? 'Under a minute' : `${Math.round(secs / 60)} minute${Math.round(secs / 60) === 1 ? '' : 's'}`} and it passed. Every craving you beat makes the next one weaker.`
            : 'Most people who quit for good slipped along the way. What matters is the next choice. Logging it honestly helps you spot the pattern.'}</p>
        </div>
        <${Group} header="Which craving?">
          <div class="chip-row">${s.quits.map((q) => html`<button class="chip big ${quitIds.includes(q.id) ? 'on' : ''}" style="--c:${q.color}" onClick=${() => toggleIn(quitIds, setQuitIds, q.id)}>${q.emoji} ${q.label}</button>`)}</div>
        <//>
        <${Group} header="What set it off?" footer="Pick any that fit. Progress shows your most common triggers.">
          <div class="chip-row">${TRIGGERS.map((t) => html`<button class="chip big ${triggers.includes(t) ? 'on' : ''}" style="--c:#3B9BFF" onClick=${() => toggleIn(triggers, setTriggers, t)}>${t}</button>`)}</div>
        <//>
        ${!beaten && html`<${Group} header="Counter" footer="Only restart if you actually used. Thinking about it, or a close call, doesn’t count.">
          ${s.quits.filter((q) => quitIds.includes(q.id)).map((q) => html`<div class="row" key=${q.id}>
            <span class="row-ic tint-ic" style="--c:${q.color}">${q.emoji}</span>
            <span class="row-main"><span class="row-title">Restart ${q.label.toLowerCase()} counter</span><span class="row-sub">Best run is kept on record</span></span>
            <${Toggle} on=${restart.includes(q.id)} label=${`Restart ${q.label}`} onChange=${() => toggleIn(restart, setRestart, q.id)} />
          </div>`)}
        <//>`}
        <button class="btn btn-primary block big" onClick=${save}>Save</button>
      </div>`;
  }

  const mm = Math.floor(left / 60), ss = pad2(left % 60);
  return html`
    <${SheetBar} title="Craving SOS" left=${html`<button class="link" onClick=${close}>Close</button>`} />
    <div class="sheet-body sos-body">
      ${mode === 'game' ? html`<${FlowGame} onExit=${() => { haptic(); setMode('breathe'); }} />` : html`
      <div class="breath-stage">
        <div class="breath-ring"></div>
        <div class="breath"></div>
        <div class="breath-label">${BREATH[phase]}</div>
      </div>
      <div class="sos-timer">${left > 0 ? html`<b>${mm}:${ss}</b><span>Cravings peak and fade within 5–10 minutes. Ride the wave.</span>`
        : html`<b>Done</b><span>Five minutes. How’s the craving now?</span>`}</div>
      <div class="card sos-card" key=${card.t}>
        <span class="sos-card-e">${card.e}</span>
        <div><div class="sos-card-k">${card.k}</div><div class="sos-card-t">${card.t}</div></div>
      </div>
      <div class="sos-tools">
        ${canSpeak() && html`<${SosTool} ic=${Icon.headphones()} c="#5AC8FA" label=${talk ? 'Voice on' : 'Talk me through'} on=${talk} onClick=${toggleTalk} />`}
        <${SosTool} ic="🧩" c="#845EF7" label="Puzzle" onClick=${() => setMode('game')} />
        ${letter && html`<${SosTool} ic="💌" c="#FF375F" label="Letter" dot=${!letter.openedAt} onClick=${() => openLetter(letter.id)} />`}
        <${SosTool} ic="🧭" c="#5E5CE6" label="My plan" on=${tool === 'plan'} onClick=${() => setTool(tool === 'plan' ? '' : 'plan')} />
        ${ask.can && html`<${SosTool} ic="🤝" c="#30D158" label=${ask.asked ? 'Asked' : ask.busy ? 'Asking…' : 'Buddies'} on=${!!ask.asked} onClick=${ask.go} />`}
      </div>
      ${tool === 'plan' && html`<${SosPlan} s=${s} picked=${triggers} onPick=${(t) => setTriggers(triggers.includes(t) ? triggers.filter((x) => x !== t) : [...triggers, t])} />`}
      ${!!ask.asked && html`<${SosCheers} ask=${ask} />`}
      <details class="sos-more">
        <summary>Need more help?${Icon.chevron()}</summary>
        <div class="sos-more-b">
          ${pulse && html`<p class="sos-pulse">🌍 ${pulse.now > 0 ? html`<b>${pulse.now === 1 ? 'Someone else is' : `${pulse.now} others are`}</b> riding one out right now. ` : ''}${pulse.beaten > 0 ? html`<b>${pulse.beaten}</b> craving${pulse.beaten === 1 ? '' : 's'} beaten on Renuvia in the last day. You’re next.` : 'You’re not alone in this. Every craving passes.'}</p>`}
          ${s.reasons.length === 0 && html`<button class="link sm center-link" onClick=${openReasons}>Add your reasons for quitting, so they show up here</button>`}
          <a class="sos-line" href="tel:03001236600"><b>FRANK</b><span>Drugs advice, 24/7 · 0300 123 6600</span></a>
          <a class="sos-line" href="tel:116123"><b>Samaritans</b><span>If you’re struggling, any time · 116 123</span></a>
        </div>
      </details>`}
      <div class="sos-actions">
        <button class="btn btn-primary block big ${left === 0 ? 'glow' : ''}" onClick=${() => finish(true)}>I Beat It</button>
        <button class="btn btn-plain block" onClick=${() => finish(false)}>I Gave In</button>
      </div>
    </div>`;
}

export function openReasons() { openSheet((close) => html`<${Reasons} close=${close} />`, { tall: true }); }

export function Reasons({ close }) {
  const s = S.getState();
  const [txt, setTxt] = useState('');
  const add = (t) => {
    t = t.trim();
    if (!t) return;
    haptic(10);
    S.update((d) => d.reasons.push({ id: S.uid(), text: t }));
    setTxt('');
  };
  const have = new Set(s.reasons.map((r) => r.text));
  return html`
    <${SheetBar} title="My reasons" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Why did you quit? Write it in your own words. These show up in Craving SOS and on Home, when you need them most.</p>
      <div class="card entry-add">
        <input placeholder="I quit because…" value=${txt} maxlength="140" onInput=${(e) => setTxt(e.target.value)} onKeyDown=${(e) => e.key === 'Enter' && add(txt)} />
        <button class="btn btn-primary sm" disabled=${!txt.trim()} onClick=${() => add(txt)}>Add</button>
      </div>
      ${s.reasons.length > 0 && html`<${Group} header="Your reasons">
        ${s.reasons.map((r) => html`<div class="row" key=${r.id}>
          <span class="row-ic" style="background:#3B9BFF">💙</span>
          <span class="row-main"><span class="row-title">${r.text}</span></span>
          <button class="icon-btn muted" aria-label="Delete reason" onClick=${() => S.update((d) => { d.reasons = d.reasons.filter((x) => x.id !== r.id); })}>${Icon.trash()}</button>
        </div>`)}
      <//>`}
      <${Group} header="Ideas" footer="Tap to add. Edit later by deleting and rewriting in your own words.">
        ${REASON_IDEAS.filter((t) => !have.has(t)).map((t) => html`<button class="row tap" key=${t} onClick=${() => add(t)}>
          <span class="row-main"><span class="row-title">${t}</span></span>
          <span class="add-pill">${Icon.plus()}</span>
        </button>`)}
      <//>
    </div>`;
}

// One round shortcut under the SOS card
function SosTool({ ic, c, label, on, dot, onClick }) {
  return html`<button class="sos-tool ${on ? 'on' : ''}" style=${`--c:${c}`} aria-pressed=${on ? 'true' : undefined} onClick=${() => { haptic(); onClick(); }}>
    <span class="sos-tool-ic" aria-hidden="true">${ic}${dot && html`<i></i>`}</span><span class="sos-tool-l">${label}</span>
  </button>`;
}

// "Ask my buddies": notifies them, then shows their cheers live while you breathe
function useSosAsk() {
  const b = useBuddies();
  const [asked, setAsked] = useState(0);
  const [sent, setSent] = useState(0);
  const [cheers, setCheers] = useState([]);
  const [busy, setBusy] = useState(false);
  const seen = useRef(0);
  useEffect(() => {
    if (!asked) return undefined;
    const poll = async () => {
      try {
        const r = await A.activity();
        const fresh = r.items.filter((x) => x.kind === 'cheer' && x.at >= asked - 2000).reverse();
        if (fresh.length > seen.current) haptic([12, 40, 12]);
        seen.current = fresh.length;
        setCheers(fresh);
      } catch { /* offline: keep trying */ }
    };
    poll();
    const t = setInterval(poll, 6000);
    return () => clearInterval(t);
  }, [asked]);
  const go = async () => {
    if (busy || asked) return;
    setBusy(true); haptic(12);
    // server time, so a phone clock that runs fast or slow can't hide cheers
    try { const r = await A.sos(); setSent(r.sent); setAsked(r.at || Date.now()); } catch (e) { toast(e.message); }
    setBusy(false);
  };
  return { can: b.loaded && b.buddies.length > 0, asked, sent, cheers, busy, go };
}
function SosCheers({ ask }) {
  const { sent, cheers } = ask;
  // Who you asked, then each cheer as it arrives (newest at the top)
  return html`<div class="card sos-cheers">
    <div class="sos-cheers-h">
      <span class="sos-cheers-ic" aria-hidden="true">${Icon.check()}</span>
      <span class="sos-cheers-t"><b>Sent to ${sent} bud${sent === 1 ? 'dy' : 'dies'}</b>
        <small>${cheers.length ? `${cheers.length} ${cheers.length === 1 ? 'is' : 'are'} with you right now` : 'Their cheers will pop up here'}</small></span>
      ${!cheers.length && html`<span class="sos-wait" aria-hidden="true"><i></i><i></i><i></i></span>`}
    </div>
    ${cheers.length > 0 && html`<div class="sos-cheer-list">${[...cheers].reverse().map((c) => {
      const k = CHEER_KINDS.find((x) => x.kind === c.data?.kind) || CHEER_KINDS[0];
      return html`<div class="sos-cheer" key=${c.id}>
        <${Avatar} a=${c.who.avatar} name=${c.who.firstName} size=${32} />
        <span class="sos-cheer-t"><b>${c.who.firstName}</b><small>${k.l}</small></span>
        <span class="sos-cheer-e" aria-hidden="true">${k.e}</span>
      </div>`;
    })}</div>`}
  </div>`;
}
