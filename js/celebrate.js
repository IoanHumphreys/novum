// Milestone celebrations: a full-screen moment with confetti when you pass 1 day, 1 week, 1 month…
// plus a branded image card you can share to a Snapchat or Instagram story.
import { useState, useEffect, useRef } from '../vendor/preact-htm.js';
import { html, haptic, openSheet, SheetBar, toast, Segmented } from './ui.js';
import * as S from './store.js';
import { MILESTONES, MONEY_MILESTONES, SLOGAN } from './content.js';
import * as A from './api.js';
import { paintBanner } from './banner.js';
import { BotAvatar } from './renu-core.js';
import { lineIcon } from './goal-icons.js';

const DAY = 864e5;
const joinNames = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
export const freeOf = (quits) => (quits.length === 1 ? `${quits[0].label} free` : `free of ${joinNames(quits.map((q) => q.label))}`);

// A heart drawn on share images (the Lucide heart, scaled; share cards don't use emoji, see DESIGN.md)
function drawHeart(ctx, cx, cy, size) {
  const p = new Path2D('M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z');
  const k = size / 24;
  ctx.save(); ctx.translate(cx - 12 * k, cy - 12 * k); ctx.scale(k, k);
  ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.strokeStyle = '#ffffff'; ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.fill(p); ctx.stroke(p); ctx.restore();
}

/* ---------- which milestones are new ---------- */
// Returns the celebration to show (or null) and records every milestone reached so none repeat.
// A quit seen for the first time only celebrates if its latest milestone was in the last 2 days.
export function checkMilestones(now = Date.now()) {
  const s = S.getState();
  const record = {};
  const fresh = [];
  for (const q of s.quits) {
    const startMs = S.quitStart(q).getTime();
    if (startMs > now) continue;
    const key = `${q.id}@${q.start}`;
    const days = (now - startMs) / DAY;
    const reached = MILESTONES.filter((m) => m.days <= days).pop();
    if (!reached) continue;
    const done = s.celebrated[key];
    if (done !== undefined && done >= reached.days) continue;
    record[key] = reached.days;
    // Already tracking this quit: celebrate even if the app wasn't opened for a while (up to 2 weeks late,
    // so a milestone added in an update, like 100 days, doesn't pop up for people long past it)
    const late = now - (startMs + reached.days * DAY);
    const isNew = late < (done !== undefined ? 14 * DAY : 2 * DAY);
    if (isNew) fresh.push({ q, m: reached });
  }
  checkMoney(s, now, record);
  if (Object.keys(record).length) S.update((d) => { d.celebrated = { ...d.celebrated, ...record }; });
  if (!fresh.length) return null;
  // Show the biggest milestone; group quits that hit it together
  const top = Math.max(...fresh.map((f) => f.m.days));
  const quits = fresh.filter((f) => f.m.days === top).map((f) => f.q);
  const m = MILESTONES.find((x) => x.days === top);
  // Tell buddies, if you've switched that on
  if (s.social?.shareMilestones) A.shareMilestone({ label: m.label, quit: freeOf(quits), emoji: quits[0].emoji }).catch(() => {});
  return { m, quits };
}

// Money milestones (£50, £100, £250, £500…) across all quits. Each one is only ever marked once
// ('money' in celebrated holds the highest reached), so a reset and re-climb doesn't repeat them.
// The first check (after this update, or on a new account) marks what's already reached without a fuss.
function checkMoney(s, now, record) {
  const saved = s.quits.reduce((a, q) => a + S.savedFor(q, S.quitElapsed(q, now)), 0);
  const top = MONEY_MILESTONES.filter((m) => m <= saved).pop() || 0;
  const done = s.celebrated.money;
  if (done === undefined) { record.money = top; return; }
  if (top <= done) return;
  record.money = top;
  haptic(20);
  toast(`${S.money(top, 0)} saved by quitting. Treat yourself.`);
  if (s.social?.shareMoney) A.shareMilestone({ label: `${S.money(top, 0)} saved`, quit: 'by quitting', emoji: '💷' }).catch(() => {});
}

/* ---------- the full-screen moment ---------- */
let current = null;
const subs = new Set();
const setCurrent = (c) => { current = c; subs.forEach((f) => f(c)); };
export const celebrate = (c) => { if (c) setCurrent(c); };

export function CelebrationHost() {
  const [c, setC] = useState(current);
  useEffect(() => { subs.add(setC); return () => subs.delete(setC); }, []);
  if (!c) return null;
  if (c.welcome) return html`<${Welcome} w=${c.welcome} close=${() => setCurrent(null)} />`;
  return html`<${Celebration} key=${c.m.days + c.quits.map((q) => q.id).join()} c=${c} close=${() => setCurrent(null)} />`;
}

// After buying a plan: confetti in Renuvia's colours, Renu's face, and what the plan gives you.
// w: { name: 'Renuvia Plus', renu: 400 }
export function welcomePlan(w) { setCurrent({ welcome: w }); }
function Welcome({ w, close }) {
  const canvas = useRef();
  const [show, setShow] = useState(false);
  useEffect(() => {
    haptic([20, 60, 30]);
    const t = setTimeout(() => setShow(true), 30);
    const stop = confetti(canvas.current, ['#3B9BFF', '#5AC8FA', '#A26BFF', '#FFD60A', '#ffffff']);
    return () => { clearTimeout(t); stop(); };
  }, []);
  const talk = () => { haptic(); close(); location.hash = 'bot'; };
  return html`<div class="cel cel-welcome ${show ? 'on' : ''}" role="dialog" aria-modal="true" aria-label=${`Welcome to ${w.name}`}>
    <canvas ref=${canvas} class="cel-fx" aria-hidden="true"></canvas>
    <div class="cel-body">
      <div class="cel-renu"><${BotAvatar} look=${S.getState().bot?.look} size=${104} alive /></div>
      <div class="cel-k">You’re in</div>
      <h1 class="cel-t">Welcome to ${w.name}</h1>
      <p class="cel-s">Thank you for backing Renuvia. It keeps it independent, and it keeps Renu here for you.</p>
      <ul class="cel-list">
        <li>${lineIcon('sparkles')}<span><b>${w.renu} messages with Renu</b> every month</span></li>
        <li>${lineIcon('ui:lock')}<span>Cancel or change it any time in <b>Profile → Subscription</b></span></li>
      </ul>
      <div class="cel-actions">
        <button class="btn btn-primary block big" onClick=${talk}>Talk to Renu</button>
        <button class="btn btn-plain block big" onClick=${() => { haptic(); close(); }}>Done</button>
      </div>
    </div>
  </div>`;
}

function Celebration({ c, close }) {
  const canvas = useRef();
  const [show, setShow] = useState(false);
  const saved = c.quits.reduce((a, q) => a + S.savedFor(q, S.quitElapsed(q)), 0);
  const color = c.quits[0]?.color || '#3B9BFF';
  useEffect(() => {
    haptic([20, 60, 30]);
    const t = setTimeout(() => setShow(true), 30);
    const stop = confetti(canvas.current, [color, '#3B9BFF', '#FFD60A', '#30D158', '#FF375F', '#ffffff']);
    return () => { clearTimeout(t); stop(); };
  }, []);
  const share = () => { openShareSheet(cardFor(c.quits, c.m.days, saved)); };
  return html`<div class="cel ${show ? 'on' : ''}" role="dialog" aria-modal="true" aria-label=${`${c.m.label} ${freeOf(c.quits)}`}>
    <canvas ref=${canvas} class="cel-fx" aria-hidden="true"></canvas>
    <div class="cel-body">
      <div class="cel-ring" style="--c:${color}"><b>${c.m.days}</b><span>${c.m.days === 1 ? 'day' : 'days'}</span></div>
      <div class="cel-k">Milestone unlocked</div>
      <h1 class="cel-t">${c.m.label} ${freeOf(c.quits)}</h1>
      <p class="cel-s">${saved >= 1 ? `That’s ${S.money(saved, 0)} back in your pocket. ` : ''}Every hour of this was you. Be proud.</p>
      <div class="cel-actions">
        <button class="btn btn-primary block big glow" onClick=${share}>Share It</button>
        <button class="btn btn-plain block big" onClick=${() => { haptic(); close(); }}>Keep Going</button>
      </div>
    </div>
  </div>`;
}

// Falling confetti on a canvas. Returns a stop function.
function confetti(cv, colors) {
  if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const ctx = cv.getContext('2d');
  const dpr = Math.min(2, devicePixelRatio || 1);
  const W = (cv.width = innerWidth * dpr), H = (cv.height = innerHeight * dpr);
  const bits = Array.from({ length: 160 }, (_, i) => ({
    x: Math.random() * W, y: -Math.random() * H * 0.6 - 20,
    vx: (Math.random() - 0.5) * 3 * dpr, vy: (2 + Math.random() * 3.5) * dpr,
    w: (6 + Math.random() * 6) * dpr, h: (8 + Math.random() * 10) * dpr,
    r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3, c: colors[i % colors.length], round: Math.random() < 0.3,
  }));
  let raf, t0 = performance.now(), alive = true;
  const tick = (t) => {
    if (!alive) return;
    const age = t - t0;
    ctx.clearRect(0, 0, W, H);
    ctx.globalAlpha = age > 3200 ? Math.max(0, 1 - (age - 3200) / 900) : 1;
    for (const b of bits) {
      b.vy += 0.045 * dpr; b.x += b.vx + Math.sin((t + b.r * 500) / 400) * 0.6 * dpr; b.y += b.vy; b.r += b.vr;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r); ctx.fillStyle = b.c;
      if (b.round) { ctx.beginPath(); ctx.arc(0, 0, b.w / 2, 0, 6.28); ctx.fill(); } else ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h * Math.abs(Math.cos(b.r)));
      ctx.restore();
    }
    if (age < 4200) raf = requestAnimationFrame(tick); else ctx.clearRect(0, 0, W, H);
  };
  raf = requestAnimationFrame(tick);
  return () => { alive = false; cancelAnimationFrame(raf); };
}

/* ---------- the share card ---------- */
// What goes on the card
const capFirst = (t) => (t ? t[0].toUpperCase() + t.slice(1) : t);
export function cardFor(quits, days, saved) {
  const d = Math.floor(days);
  const social = S.getState().social || {};
  const now = Date.now();
  const items = quits.map((q) => ({ e: q.emoji, l: q.label, c: q.color, d: Math.floor(S.quitElapsed(q, now) / 864e5) }));
  return {
    number: d, unit: d === 1 ? 'DAY' : 'DAYS', headline: capFirst(quits.length > 2 ? `free of all ${quits.length}` : freeOf(quits)), saved, color: quits[0]?.color || '#3B9BFF', colors: quits.map((q) => q.color),
    emoji: quits.length === 1 ? quits[0].emoji : '💙',
    // Several quits on different days: each gets its own row and number (one shared number would hide the longer streaks)
    list: items.length > 1 && new Set(items.map((x) => x.d)).size > 1 ? items : null,
    banner: social.banner, avatar: social.avatar, name: A.getSession()?.user?.firstName || '',
  };
}
// One row per quit: emoji, "Cannabis free", and its own days in its colour
// How many rows a list takes on the card: two quits, plus one "and more" row when there are more
export const rowCount = (list) => Math.min(list.length, 2) + (list.length >= 2 ? 1 : 0);
function drawRows(ctx, list, x, y, w, rowH, big) {
  if (list.length >= 2) {
    // A skeleton row under the first two: dashed, faded, pointing to the app for the rest
    const top = y + 2 * (rowH + 14), mid = top + rowH / 2, more = list.length - 2;
    roundRect(ctx, x, top, w, rowH, rowH / 2.6); ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill();
    ctx.save(); ctx.setLineDash([14, 10]); ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.font = `${Math.round(rowH * 0.36)}px ${FONT}`; ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.55;
    // Two quits: an invite to the app. More: the next few emoji and how many aren't shown
    const text = more > 0 ? `+${more} more on Renuvia` : 'See all your progress on Renuvia';
    if (more > 0) list.slice(2, 5).forEach((it, k) => { ctx.beginPath(); ctx.arc(x + 44 + k * 34, mid, 11, 0, Math.PI * 2); ctx.fillStyle = lighten(it.c); ctx.fill(); });
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; fitFont(ctx, text, 800, Math.round(rowH * 0.3), more > 0 ? w * 0.62 : w - 60);
    ctx.textAlign = more > 0 ? 'right' : 'center'; ctx.fillText(text, more > 0 ? x + w - 30 : x + w / 2, mid + 2);
  }
  list.slice(0, 2).forEach((it, i) => {
    const top = y + i * (rowH + 14);
    roundRect(ctx, x, top, w, rowH, rowH / 2.6); ctx.fillStyle = hexA(it.c, 0.16); ctx.fill();
    ctx.strokeStyle = hexA(it.c, 0.45); ctx.lineWidth = 3; ctx.stroke();
    const mid = top + rowH / 2;
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    // A dot in the quit's colour where the emoji used to be (no emoji on share cards, DESIGN.md)
    ctx.beginPath(); ctx.arc(x + 30 + rowH * 0.22, mid, rowH * 0.17, 0, Math.PI * 2); ctx.fillStyle = lighten(it.c); ctx.fill();
    ctx.fillStyle = '#fff'; fitFont(ctx, `${it.l} free`, 800, Math.round(rowH * 0.34), w * 0.45); ctx.fillText(`${it.l} free`, x + 30 + rowH * 0.7, mid + 2);
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.font = `800 ${Math.round(rowH * 0.22)}px ${FONT}`;
    const unit = it.d === 1 ? 'DAY' : 'DAYS';
    ctx.fillText(unit, x + w - 30, mid + 4);
    const uw = ctx.measureText(unit).width;
    ctx.fillStyle = lighten(it.c); ctx.font = `900 ${Math.round(rowH * (big ? 0.56 : 0.5))}px ${FONT}`;
    ctx.fillText(String(it.d), x + w - 30 - uw - 14, mid + 4);
  });
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'center';
}

export const FONT = '-apple-system, "SF Pro Display", "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
let iconImg = null;
function loadIcon() {
  if (!iconImg) iconImg = new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = 'icons/icon-512-v5.png'; });
  return iconImg;
}
export function spaced(ctx, text, x, y, gap) {
  const chars = [...text];
  const w = chars.reduce((a, ch) => a + ctx.measureText(ch).width, 0) + gap * (chars.length - 1);
  let cx = x - w / 2;
  ctx.textAlign = 'left';
  for (const ch of chars) { ctx.fillText(ch, cx, y); cx += ctx.measureText(ch).width + gap; }
  ctx.textAlign = 'center';
}
export function fitFont(ctx, text, weight, size, max) {
  let s = size;
  do { ctx.font = `${weight} ${s}px ${FONT}`; s -= 4; } while (ctx.measureText(text).width > max && s > 24);
}

// 1080×1920, the size of a phone story: your banner, avatar and name on top, then the streak
export async function drawCard(card, format = 'story') {
  if (format === 'square') return drawSquare(card);
  const W = 1080, H = 1920, BAND = 600;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  // background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0c1a33'); bg.addColorStop(0.55, '#060a14'); bg.addColorStop(1, '#04060b');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  // banner across the top, fading into the page
  paintBanner(ctx, card.banner, 0, 0, W, BAND, W / 360);
  const fade = ctx.createLinearGradient(0, BAND * 0.45, 0, BAND);
  fade.addColorStop(0, 'rgba(6,10,20,0)'); fade.addColorStop(1, 'rgba(6,10,20,1)');
  ctx.fillStyle = fade; ctx.fillRect(0, 0, W, BAND + 2);
  const glow = ctx.createRadialGradient(540, 1100, 40, 540, 1100, 560);
  glow.addColorStop(0, hexA(card.color, 0.28)); glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, BAND, W, H - BAND);
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  // wordmark on the banner
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 18;
  ctx.fillStyle = '#ffffff'; ctx.font = `900 40px ${FONT}`;
  spaced(ctx, 'RENUVIA', 540, 120, 16);
  ctx.restore();
  // avatar with a dark ring, overlapping the banner
  const AX = 540, AY = 520, AR = 125;
  ctx.fillStyle = '#060a14'; ctx.beginPath(); ctx.arc(AX, AY, AR + 14, 0, Math.PI * 2); ctx.fill();
  const av = await loadAvatar(card.avatar);
  ctx.save(); ctx.beginPath(); ctx.arc(AX, AY, AR, 0, Math.PI * 2); ctx.clip();
  if (av) ctx.drawImage(av, AX - AR, AY - AR, AR * 2, AR * 2);
  else {
    const g = ctx.createLinearGradient(AX - AR, AY - AR, AX + AR, AY + AR);
    g.addColorStop(0, '#5ac8fa'); g.addColorStop(1, '#1a4fd6');
    ctx.fillStyle = g; ctx.fillRect(AX - AR, AY - AR, AR * 2, AR * 2);
    ctx.fillStyle = '#fff'; ctx.font = `900 120px ${FONT}`; ctx.textBaseline = 'middle';
    ctx.fillText((card.name || 'N')[0].toUpperCase(), AX, AY + 6); ctx.textBaseline = 'alphabetic';
  }
  ctx.restore();
  if (card.name) { ctx.fillStyle = '#ffffff'; fitFont(ctx, card.name, 800, 64, 800); ctx.fillText(card.name, 540, 735); }
  // several quits on different days: a row each instead of the rings
  if (card.list) {
    const rowH = 140;
    const total = rowCount(card.list) * (rowH + 14) - 14;
    drawRows(ctx, card.list, 110, 1090 - total / 2, 860, rowH, true);
  }
  // rings: one per quit, outermost first
  const RY = 1090;
  const colors = (card.colors && card.colors.length ? card.colors : [card.color]).slice(0, 3);
  if (!card.list) colors.forEach((c, i) => {
    const r = 250 - i * 44;
    ctx.lineWidth = 32; ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.beginPath(); ctx.arc(540, RY, r, 0, Math.PI * 2); ctx.stroke();
    const g = ctx.createLinearGradient(540 - r, RY - r, 540 + r, RY + r);
    g.addColorStop(0, c); g.addColorStop(1, lighten(c));
    ctx.strokeStyle = g; ctx.beginPath(); ctx.arc(540, RY, r, -Math.PI / 2, Math.PI * 1.5 - 0.0001); ctx.stroke();
  });
  // number
  if (!card.list) {
    ctx.fillStyle = '#ffffff';
    fitFont(ctx, String(card.number), 900, card.number >= 1000 ? 160 : 210, 330 - (colors.length - 1) * 80);
    ctx.fillText(String(card.number), 540, RY + 50);
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.font = `800 38px ${FONT}`;
    spaced(ctx, card.unit, 540, RY + 115, 12);
  }
  // words
  ctx.fillStyle = '#ffffff';
  fitFont(ctx, card.headline, 800, 76, 920);
  ctx.fillText(card.headline, 540, 1470);
  if (card.saved >= 1) {
    ctx.fillStyle = '#5aaeff'; ctx.font = `800 58px ${FONT}`;
    ctx.fillText(`${S.money(card.saved, 0)} saved`, 540, 1560);
  } else {
    drawHeart(ctx, 540, 1540, 60);
  }
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.font = `500 36px ${FONT}`;
  ctx.fillText(SLOGAN, 540, 1760);
  ctx.fillStyle = '#5aaeff'; ctx.font = `800 36px ${FONT}`;
  ctx.fillText('renuvia.app', 540, 1830);
  return new Promise((ok) => cv.toBlob((b) => ok(b), 'image/png'));
}
// DiceBear can return a PNG with CORS headers, so it can be drawn onto the card
export function loadAvatar(a) {
  if (!a) return Promise.resolve(null);
  return new Promise((ok) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const t = setTimeout(() => ok(null), 5000);
    img.onload = () => { clearTimeout(t); ok(img); };
    img.onerror = () => { clearTimeout(t); ok(null); };
    img.src = a.style === 'owner' ? '/icons/owner-v1.png' : `https://api.dicebear.com/9.x/${a.style}/png?seed=${encodeURIComponent(a.seed)}${a.bg ? `&backgroundColor=${a.bg}` : ''}&size=256`;
  });
}
export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
const hexRGB = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const hexA = (h, a) => { try { const [r, g, b] = hexRGB(h); return `rgba(${r},${g},${b},${a})`; } catch { return `rgba(59,155,255,${a})`; } };
export const lighten = (h) => { try { const [r, g, b] = hexRGB(h).map((v) => Math.round(v + (255 - v) * 0.45)); return `rgb(${r},${g},${b})`; } catch { return '#9fd0ff'; } };

// 1080×1080, like a home-screen widget: your banner fills the card, with a frosted panel holding the streak
async function drawSquare(card) {
  const W = 1080;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = W;
  const ctx = cv.getContext('2d');
  paintBanner(ctx, card.banner, 0, 0, W, W, W / 360);
  const dim = ctx.createLinearGradient(0, 0, 0, W);
  dim.addColorStop(0, 'rgba(4,6,11,0.15)'); dim.addColorStop(1, 'rgba(4,6,11,0.55)');
  ctx.fillStyle = dim; ctx.fillRect(0, 0, W, W);
  // the widget panel
  const P = 70, R = 90;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 20;
  roundRect(ctx, P, P, W - P * 2, W - P * 2, R);
  ctx.fillStyle = 'rgba(10,14,24,0.72)'; ctx.fill();
  ctx.restore();
  roundRect(ctx, P, P, W - P * 2, W - P * 2, R);
  ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 3; ctx.stroke();
  const glow = ctx.createRadialGradient(W - 300, 420, 20, W - 300, 420, 420);
  glow.addColorStop(0, hexA(card.color, 0.32)); glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save(); roundRect(ctx, P, P, W - P * 2, W - P * 2, R); ctx.clip(); ctx.fillStyle = glow; ctx.fillRect(0, 0, W, W); ctx.restore();
  // top row: avatar + name, wordmark
  const L = P + 70, AY = P + 110, AR = 46;
  const av = await loadAvatar(card.avatar);
  ctx.save(); ctx.beginPath(); ctx.arc(L + AR, AY, AR, 0, Math.PI * 2); ctx.clip();
  if (av) ctx.drawImage(av, L, AY - AR, AR * 2, AR * 2);
  else { ctx.fillStyle = '#3b9bff'; ctx.fillRect(L, AY - AR, AR * 2, AR * 2); ctx.fillStyle = '#fff'; ctx.font = `900 48px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText((card.name || 'N')[0].toUpperCase(), L + AR, AY + 3); }
  ctx.restore();
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  ctx.fillStyle = '#fff'; fitFont(ctx, card.name || 'Me', 800, 44, 420); ctx.fillText(card.name || 'Me', L + AR * 2 + 24, AY);
  ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.font = `900 30px ${FONT}`;
  spaced(ctx, 'RENUVIA', W - P - 150, AY, 10);
  ctx.textBaseline = 'alphabetic';
  if (card.list) {
    const rowH = 120;
    const total = rowCount(card.list) * (rowH + 14) - 14;
    drawRows(ctx, card.list, L, 480 - total / 2, W - L * 2, rowH, false);
  } else {
  // big number on the left
  ctx.textAlign = 'left'; ctx.fillStyle = '#fff';
  fitFont(ctx, String(card.number), 900, 300, 470);
  ctx.fillText(String(card.number), L - 8, 620);
  ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.font = `800 40px ${FONT}`;
  ctx.fillText(card.unit.split('').join(' '), L, 690);
  // ring on the right, one per quit
  const RX = W - P - 220, RY = 520;
  (card.colors?.length ? card.colors : [card.color]).slice(0, 3).forEach((c, i) => {
    const r = 140 - i * 34;
    ctx.lineWidth = 24; ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.arc(RX, RY, r, 0, Math.PI * 2); ctx.stroke();
    const g = ctx.createLinearGradient(RX - r, RY - r, RX + r, RY + r);
    g.addColorStop(0, c); g.addColorStop(1, lighten(c));
    ctx.strokeStyle = g; ctx.beginPath(); ctx.arc(RX, RY, r, -Math.PI / 2, Math.PI * 1.5 - 0.0001); ctx.stroke();
  });
  ctx.textAlign = 'center'; drawHeart(ctx, RX, RY, 84);
  }
  // headline and saved
  ctx.textAlign = 'left'; ctx.fillStyle = '#fff';
  fitFont(ctx, card.headline, 800, 60, W - L * 2);
  ctx.fillText(card.headline, L, 800);
  if (card.saved >= 1) {
    const t = `${S.money(card.saved, 0)} saved`;
    ctx.font = `800 40px ${FONT}`;
    const tw = ctx.measureText(t).width;
    roundRect(ctx, L, 836, tw + 56, 72, 36); ctx.fillStyle = hexA(card.color, 0.28); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillText(t, L + 28, 886);
  }
  ctx.textAlign = 'right'; ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.font = `700 30px ${FONT}`;
  ctx.fillText('renuvia.app', W - L, 886);
  return new Promise((ok) => cv.toBlob((b) => ok(b), 'image/png'));
}

/* ---------- share sheet: preview, then Share (or save) ---------- */
// The image is made when the sheet opens, so tapping Share can open the share menu straight away
// (iPhone only allows that directly from a tap).
export function openShareSheet(card) {
  openSheet((close) => html`<${ShareSheet} card=${card} close=${close} />`, { tall: true });
}
// Share any image: make() returns a Promise of a PNG blob (used by Renuvia Rewind)
export function openImageShare(make, alt, title = 'Share') {
  openSheet((close) => html`<${ShareSheet} make=${make} alt=${alt} title=${title} close=${close} />`, { tall: true });
}
// A streak card can be a story (9:16) or a square widget-style post (1:1)
const FORMATS = [{ value: 'story', label: 'Story' }, { value: 'square', label: 'Square' }];
function ShareSheet({ card, make, alt, title = 'Share your streak', close }) {
  const [blob, setBlob] = useState(null);
  const [url, setUrl] = useState('');
  const [format, setFormat] = useState('story');
  useEffect(() => {
    let u = '', alive = true;
    setUrl(''); setBlob(null);
    (make ? make() : drawCard(card, format)).then((b) => { if (!alive) return; setBlob(b); u = URL.createObjectURL(b); setUrl(u); });
    return () => { alive = false; if (u) URL.revokeObjectURL(u); };
  }, [format]);
  const file = blob && new File([blob], 'renuvia-streak.png', { type: 'image/png' });
  const canShare = !!(file && navigator.canShare && navigator.canShare({ files: [file] }));
  const share = async () => {
    haptic();
    try { await navigator.share({ files: [file] }); } catch (e) { if (e.name !== 'AbortError') toast('Couldn’t open sharing. Try Save image instead.'); }
  };
  const save = () => {
    const a = document.createElement('a');
    a.href = url; a.download = 'renuvia-streak.png';
    document.body.appendChild(a); a.click(); a.remove();
    toast('Image saved');
  };
  return html`
    <${SheetBar} title=${title} right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body share-sheet">
      ${card && !make && html`<div class="share-fmt"><${Segmented} small options=${FORMATS} value=${format} onChange=${(v) => { haptic(6); setFormat(v); }} /></div>`}
      <div class="share-preview ${format === 'square' && !make ? 'sq' : ''}">${url ? html`<img src=${url} alt=${alt || `${card.number} ${card.unit.toLowerCase()} ${card.headline}`} />` : html`<div class="share-wait">Making your card…</div>`}</div>
      <p class="muted center tiny">${format === 'square' && !make ? 'Square, for a post or a chat.' : 'Sized for a Snapchat or Instagram story.'}</p>
      ${canShare && html`<button class="btn btn-primary block big" onClick=${share}>Share</button>`}
      <button class="btn ${canShare ? 'btn-plain' : 'btn-primary'} block big" disabled=${!url} onClick=${save}>Save Image</button>
    </div>`;
}
