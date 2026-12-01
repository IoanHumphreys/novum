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

/* ---------- one-off lines (breathing, workout coach) ---------- */
// Says it now. interrupt: drop anything still queued first (so a cue is never late)
export function say(text, { interrupt = false, rate = 1 } = {}) {
  if (!canSpeak() || !text) return;
  try {
    if (interrupt) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(forSpeech(text));
    if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-GB';
    u.rate = rate;
    speechSynthesis.speak(u);
  } catch { /* not allowed yet */ }
}
export const hush = () => { try { if (canSpeak()) speechSynthesis.cancel(); } catch { /* nothing to stop */ } };
// Which voice is used, for the Voice section ("Daniel (Enhanced)"), and whether it's one of the better ones
export const voiceInfo = () => ({ name: voice ? voice.name : '', british: !!voice && /^en[-_]GB/i.test(voice.lang), good: !!voice && /enhanced|premium|natural/i.test(voice.name) });

/* ---------- chimes: so you know when it's your turn, without looking ---------- */
let ac = null;
export function chime(kind) {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    // listen: two notes rising · sent: one soft note · end: two notes falling
    const notes = kind === 'listen' ? [660, 880] : kind === 'end' ? [700, 520] : [600];
    notes.forEach((f, i) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      const t = ac.currentTime + i * 0.11;
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.12, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g).connect(ac.destination);
      o.start(t); o.stop(t + 0.25);
    });
  } catch { /* no audio */ }
}

/* ---------- breathing, talked through (in 4, hold 4, out 6: a 14-second cycle) ---------- */
// What to say at each second of the cycle; every few cycles a short line of encouragement on the out-breath
const CUES = { 0: 'Breathe in', 1: 'two', 2: 'three', 3: 'four', 4: 'Hold', 8: 'And slowly out' };
const CALM = ['You’re doing well.', 'This craving will pass.', 'Let your shoulders drop.', 'Nothing to do but breathe.', 'Each breath makes it smaller.', 'You’ve got this.'];
export function breathCue(elapsedSecs) {
  const cycle = Math.floor(elapsedSecs / 14);
  const sec = Math.floor(elapsedSecs % 14);
  if (sec === 11 && cycle % 3 === 2) return CALM[Math.floor(cycle / 3) % CALM.length];
  return CUES[sec] || '';
}

/* ---------- logging a set by voice ---------- */
// "done", "done, 10 reps at 40 kilos", "40 kilos for 8", "10 at 40", "12 reps", "45 seconds" → { kg?, r?, s? } (or null)
const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, hundred: 100 };
export function parseSet(said) {
  let t = ` ${String(said || '').toLowerCase().replace(/[,!?]/g, ' ').replace(/\bhalf\b/g, '.5')} `;
  // number words ("ten reps", "forty two kilos") into digits
  t = t.replace(/\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)[\s-]+(one|two|three|four|five|six|seven|eight|nine)\b/g, (m, a, b) => ` ${WORDS[a] + WORDS[b]} `);
  t = t.replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred)\b/g, (w) => ` ${WORDS[w]} `);
  t = t.replace(/(\d)\s+point\s+(\d)/g, '$1.$2').replace(/(\d)\s+\.5/g, '$1.5').replace(/\s+/g, ' ');
  const N = '(\\d+(?:\\.\\d+)?)';
  const KG = '(?:kg|kgs|kilo|kilos|kilograms?|k)';
  const REPS = '(?:reps?|times|rep)';
  let kg; let r; let s;
  let m;
  if ((m = t.match(new RegExp(`${N}\\s*${REPS}?\\s*(?:at|with|@|x|by|times)\\s*${N}\\s*${KG}?`)))) { r = +m[1]; kg = +m[2]; }
  else if ((m = t.match(new RegExp(`${N}\\s*${KG}\\s*(?:for|x|times|by)?\\s*${N}`)))) { kg = +m[1]; r = +m[2]; }
  else if ((m = t.match(new RegExp(`${N}\\s*${REPS}`)))) r = +m[1];
  if ((m = t.match(new RegExp(`${N}\\s*(?:seconds?|secs?)`)))) { s = +m[1]; r = undefined; }
  if (kg === undefined && (m = t.match(new RegExp(`${N}\\s*${KG}\\b`)))) kg = +m[1];
  const done = /\b(done|finished|complete|completed|logged?|tick)\b/.test(t);
  if (kg === undefined && r === undefined && s === undefined && !done) return null;
  const out = {};
  if (kg !== undefined && kg <= 999) out.kg = kg;
  if (r !== undefined && r >= 1 && r <= 200) out.r = Math.round(r);
  if (s !== undefined && s >= 1 && s <= 3600) out.s = Math.round(s);
  return out;
}

// Things said to end a hands-free conversation
export const isGoodbye = (t) => /^(ok(ay)?[, ]+)?(that'?s all|that is all|bye|goodbye|bye renu|stop listening|that'?s it|i'?m done|end)(\s+renu)?[.!]?$/i.test(String(t).trim());
