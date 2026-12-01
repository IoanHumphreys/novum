// Talking to Renu: listening with the phone's own speech recognition, and reading replies aloud with its own voices.
// Both are built into the browser (free, no server). With headphones or Bluetooth glasses connected, the phone uses
// their microphone and speakers by itself, so this works the same with AirPods or smart glasses.
// On iPhone, Apple may process the speech recognition; the privacy notice says so.

const Rec = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
export const canListen = () => !!Rec;
export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

/* ---------- listening ---------- */
// Listens for one thing said. onText(text) as the words come in; onEnd(text) when they stop talking ('' if nothing was
// heard); onError(code) when it can't ('not-allowed' = no permission or the phone wants a tap first).
// Returns stop(): stops listening early (what was heard so far still arrives in onEnd).
export function listen({ onText, onEnd, onError }) {
  if (!Rec) { onError?.('unsupported'); return () => {}; }
  const r = new Rec();
  r.lang = 'en-GB';
  r.interimResults = true;
  r.continuous = false;
  r.maxAlternatives = 1;
  let text = '';
  let failed = false;
  r.onresult = (e) => {
    text = [...e.results].map((x) => x[0].transcript).join('').trim();
    onText?.(text);
  };
  r.onerror = (e) => {
    // "no-speech" and "aborted" just mean nothing was said: that ends normally with ''
    if (e.error === 'no-speech' || e.error === 'aborted') return;
    failed = true;
    onError?.(e.error || 'error');
  };
  r.onend = () => { if (!failed) onEnd?.(text); };
  try { r.start(); } catch { failed = true; onError?.('not-allowed'); }
  return () => { try { r.stop(); } catch { /* already stopped */ } };
}

/* ---------- speaking ---------- */
// A British voice if the phone has one (the better-quality ones first), otherwise any English one
let voice = null;
function pickVoice() {
  if (!canSpeak()) return null;
  const all = speechSynthesis.getVoices();
  if (!all.length) return null;
  const score = (v) => (/^en[-_]GB/i.test(v.lang) ? 10 : /^en/i.test(v.lang) ? 5 : 0) + (/enhanced|premium|natural/i.test(v.name) ? 3 : 0) + (v.localService ? 1 : 0);
  return [...all].sort((a, b) => score(b) - score(a))[0];
}
if (canSpeak()) {
  voice = pickVoice();
  speechSynthesis.addEventListener?.('voiceschanged', () => { voice = pickVoice(); });
}

// iPhones only let a page speak after a tap: call this from the tap that starts voice, so later replies can be read out
export function unlockSpeech() {
  if (!canSpeak()) return;
  try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch { /* not allowed */ }
}

// Renu's text as it should sound: no **bold** marks, bullets or emoji, units said in words
export function forSpeech(text) {
  return String(text || '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/^\s*[-•*]\s+/gm, '')
    .replace(/^\s*(\d{1,2})[.)]\s+/gm, '$1. ')
    .replace(/\p{Extended_Pictographic}(️|‍\p{Extended_Pictographic})*/gu, '')
    .replace(/(\d)\s*[×x]\s*(\d)/g, '$1 by $2')
    .replace(/(\d)\s*kg\b/g, '$1 kilos')
    .replace(/(\d)\s*[–-]\s*(\d)/g, '$1 to $2')
    .replace(/\s*\n+\s*/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

// Reads a reply aloud while it's still being written: each sentence as soon as it's complete, then whatever is left
// at the end. feed(textSoFar) as it grows, finish(fullText) when it's done, cancel() to stop talking.
// onDone() once everything has been said (not after cancel).
export function speaker({ onStart, onDone } = {}) {
  let said = 0;          // characters of the (cleaned) text already queued
  let pending = 0;       // utterances queued but not finished
  let finished = false;
  let cancelled = false;
  let started = false;
  const done = () => { if (finished && !pending && !cancelled) { cancelled = true; onDone?.(); } };
  const say = (part) => {
    const t = part.trim();
    if (!t || !canSpeak()) return;
    const u = new SpeechSynthesisUtterance(t);
    if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-GB';
    u.rate = 1.02;
    pending++;
    u.onstart = () => { if (!started) { started = true; onStart?.(); } };
    u.onend = u.onerror = () => { pending--; done(); };
    speechSynthesis.speak(u);
  };
  const feed = (raw) => {
    if (cancelled || finished) return;
    const t = forSpeech(raw);
    if (t.length <= said) return;
    // Up to the last finished sentence (., ! or ? followed by a space)
    const rest = t.slice(said);
    const m = rest.match(/^[\s\S]*[.!?](?=\s)/);
    if (!m) return;
    say(m[0]);
    said += m[0].length;
  };
  const finish = (raw) => {
    if (cancelled || finished) return;
    const t = forSpeech(raw);
    if (t.length > said) say(t.slice(said));
    said = t.length;
    finished = true;
    done();
  };
  const cancel = () => { cancelled = true; try { if (canSpeak()) speechSynthesis.cancel(); } catch { /* nothing to stop */ } };
  return { feed, finish, cancel };
}

/* ---------- keep the screen on during hands-free (iPhones pause web apps when the screen locks) ---------- */
let lock = null;
export async function keepAwake(on) {
  try {
    if (on && !lock && navigator.wakeLock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener?.('release', () => { lock = null; }); }
    else if (!on && lock) { await lock.release(); lock = null; }
  } catch { lock = null; }
}

// Things said to end a hands-free conversation
export const isGoodbye = (t) => /^(ok(ay)?[, ]+)?(that'?s all|that is all|bye|goodbye|bye renu|stop listening|that'?s it|i'?m done|end)(\s+renu)?[.!]?$/i.test(String(t).trim());
