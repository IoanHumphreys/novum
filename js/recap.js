// "Your week": the last 7 days at a glance (check-ins, cravings beaten, money saved, mood and cravings
// compared with the week before, and what your body did), with a story-sized card to share.
// The Sunday evening recap notification opens it (#recap), and so does Progress.
import { html, haptic, openSheet, SheetBar, Group, Icon } from './ui.js';
import * as S from './store.js';
import { MOODS, MOOD_COLORS, healthFor, SLOGAN } from './content.js';
import { AreaIcon } from './shared.js';
import { paintBanner } from './banner.js';
import { openImageShare, FONT, spaced, fitFont, roundRect } from './celebrate.js';

const DAY = 864e5;
const avg = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);

export function weekStats(s, now = Date.now()) {
  const keys = Array.from({ length: 7 }, (_, i) => S.dayKey(S.addDays(new Date(now), i - 6)));
  const prev = Array.from({ length: 7 }, (_, i) => S.dayKey(S.addDays(new Date(now), i - 13)));
  const moods = (ks) => ks.map((k) => s.checkins[k]?.mood).filter((x) => typeof x === 'number' && x > 0);
  const crav = (ks) => ks.flatMap((k) => s.quits.map((q) => s.checkins[k]?.[q.id])).filter((x) => typeof x === 'number');
  const from = now - 7 * DAY;
  const cr = s.cravings.filter((c) => c.t > from && c.t <= now);
  const started = s.quits.filter((q) => S.quitStart(q).getTime() < now);
  const body = [];
  for (const q of started) {
    const t0 = S.quitStart(q).getTime();
    for (const x of healthFor(q) || []) {
      const at = t0 + x.h * 3600e3;
      if (x.h > 0 && at > from && at <= now) body.push({ ...x, at, q });
    }
  }
  body.sort((a, b) => b.at - a.at);
  const nextUp = started.flatMap((q) => (healthFor(q) || []).filter((x) => S.quitStart(q).getTime() + x.h * 3600e3 > now).slice(0, 1).map((x) => ({ ...x, q, at: S.quitStart(q).getTime() + x.h * 3600e3 })))
    .sort((a, b) => a.at - b.at)[0] || null;
  const longest = [...started].sort((a, b) => S.quitStart(a) - S.quitStart(b))[0];
  return {
    from, to: now,
    checkins: moods(keys).length,
    mood: avg(moods(keys)), moodPrev: avg(moods(prev)),
    craving: avg(crav(keys)), cravingPrev: avg(crav(prev)),
    beaten: cr.filter((c) => c.beaten).length, sos: cr.length,
    saved: started.reduce((a, q) => a + S.savedInWindow(q, from, now, now), 0),
    habits: s.goals.filter((g) => g.type === 'habit').reduce((a, g) => a + (g.ticks || []).filter((k) => keys.includes(k)).length, 0),
    body, nextUp,
    days: longest ? Math.floor(S.quitElapsed(longest, now) / DAY) : 0,
    longest,
  };
}

const moodOf = (v) => (v == null ? null : MOODS[Math.min(MOODS.length, Math.max(1, Math.round(v))) - 1]);
function trend(a, b, lowerIsBetter) {
  if (a == null || b == null || b === 0) return null;
  const ch = Math.round(((a - b) / b) * 100);
  if (Math.abs(ch) < 5) return { t: 'steady', good: null };
  return { t: `${ch < 0 ? 'down' : 'up'} ${Math.abs(ch)}%`, good: lowerIsBetter ? ch < 0 : ch > 0 };
}
const range = (a, b) => `${new Date(a).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} – ${new Date(b).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`;

export function openRecap() { haptic(); openSheet((close) => html`<${Recap} close=${close} />`, { tall: true }); }

function Recap({ close }) {
  const s = S.getState();
  const w = weekStats(s);
  const m = moodOf(w.mood);
  const ct = trend(w.craving, w.cravingPrev, true);
  const mt = trend(w.mood, w.moodPrev, false);
  const share = () => openImageShare(() => drawRecap(s, w), `My week in Renuvia: ${w.checkins} of 7 check-ins, ${w.beaten} cravings beaten, ${S.money(w.saved, 0)} saved`, 'Share your week');
  // The 7 days, oldest first, each with that day's mood (if checked in)
  const days = Array.from({ length: 7 }, (_, i) => { const d = S.addDays(new Date(w.to), i - 6); return { d, mood: s.checkins[S.dayKey(d)]?.mood || 0 }; });
  // Calm design: plain dark cards, one small tinted line icon per number, colour only where it means something (moods, the trend)
  const stat = (icon, c, label, big, unit) => html`<div class="rc-stat">
    <div class="rc-stat-k"><span class="rc-ic" style=${`--c:${c}`}>${icon}</span>${label}</div>
    <b>${big}</b><span class="rc-stat-u">${unit}</span></div>`;
  return html`
    <${SheetBar} title="Your week" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body">
      <div class="rc-head">
        <div class="rc-range">${range(w.from, w.to)}</div>
        ${w.longest ? html`<div class="rc-big"><b>Day ${w.days}</b><span>${w.longest.label} free</span></div>` : html`<div class="rc-big"><b>Your week</b></div>`}
        <p class="rc-sub">${w.beaten ? `You beat ${w.beaten} craving${w.beaten === 1 ? '' : 's'} this week. That’s strength.` : w.checkins >= 5 ? 'You showed up nearly every day. That’s how change sticks.' : 'Every day you keep going counts. Here’s how this one went.'}</p>
        <div class="rc-days" aria-label="Your mood each day">${days.map(({ d, mood }, i) => html`<div key=${i} class="rc-day ${i === 6 ? 'today' : ''}">
          <small>${d.toLocaleDateString('en-GB', { weekday: 'narrow' })}</small>
          <i class=${mood ? 'has' : ''} style=${mood ? `--c:${MOOD_COLORS[mood - 1]}` : ''} title=${mood ? MOODS[mood - 1].l : 'No check-in'}></i></div>`)}</div>
      </div>
      <div class="rc-grid">
        ${stat(Icon.checkin(), '#3B9BFF', 'Check-ins', `${w.checkins}/7`, w.checkins === 7 ? 'every single day' : 'days this week')}
        ${stat(Icon.shield(), '#30D158', 'Cravings beaten', w.beaten, w.sos ? `of ${w.sos} in SOS` : 'none needed SOS')}
        ${stat(Icon.pound(), '#FFD60A', 'Saved', S.money(w.saved, 0), 'this week')}
        ${stat(Icon.heart(), m ? MOOD_COLORS[m.v - 1] : '#BF5AF2', 'Mood', m ? m.l : '–', mt ? `${mt.t} on last week` : 'on average')}
      </div>
      ${ct && html`<div class="rc-trend ${ct.good ? 'good' : ct.good === false ? 'bad' : ''}">
        <span class="rc-ic">${Icon.pulse()}</span>
        <p><b>Cravings ${ct.t}</b> on the week before${ct.good ? '. They really do fade.' : ct.good === false ? '. Tough weeks happen, and SOS is always one tap away.' : '.'}</p>
      </div>`}
      ${w.body.length > 0 && html`<${Group} header="What your body did this week">
        ${w.body.slice(0, 6).map((x) => html`<div class="row" key=${x.q.id + x.h}>
          <span class="row-ic tinted" style=${`--c:${x.q.color}`}><${AreaIcon} area=${x.area} /></span>
          <span class="row-main"><span class="row-title">${x.title}</span><span class="row-sub">${x.text}</span></span>
        </div>`)}
      <//>`}
      ${w.nextUp && html`<p class="group-f rc-next">Next up: <b>${w.nextUp.title.toLowerCase()}</b> (${w.nextUp.q.label}), ${new Date(w.nextUp.at).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })}.</p>`}
      <button class="btn btn-primary block big mt8" onClick=${share}>Share my week</button>
    </div>`;
}

/* ---------- the share card: 1080×1920 ---------- */
export async function drawRecap(s, w) {
  const W = 1080, H = 1920;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0c1a33'); bg.addColorStop(0.5, '#060a14'); bg.addColorStop(1, '#04060b');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  paintBanner(ctx, s.social?.banner, 0, 0, W, 520, W / 360);
  const fade = ctx.createLinearGradient(0, 200, 0, 520);
  fade.addColorStop(0, 'rgba(6,10,20,0)'); fade.addColorStop(1, 'rgba(6,10,20,1)');
  ctx.fillStyle = fade; ctx.fillRect(0, 0, W, 522);
  ctx.textAlign = 'center';
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 18;
  ctx.fillStyle = '#fff'; ctx.font = `900 40px ${FONT}`; spaced(ctx, 'RENUVIA', 540, 120, 16);
  ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.font = `800 40px ${FONT}`; spaced(ctx, 'MY WEEK', 540, 420, 12);
  ctx.fillStyle = '#fff';
  const head = w.longest ? `Day ${w.days} ${w.longest.label} free` : 'My week in Renuvia';
  fitFont(ctx, head, 900, 92, 940); ctx.fillText(head, 540, 530);
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.font = `600 36px ${FONT}`; ctx.fillText(range(w.from, w.to), 540, 595);
  // The 7 days as mood dots (same as the Your week screen): filled in the mood's colour, an empty ring if no check-in
  for (let i = 0; i < 7; i++) {
    const d = S.addDays(new Date(w.to), i - 6);
    const mood = s.checkins[S.dayKey(d)]?.mood;
    const cx = 540 + (i - 3) * 120;
    ctx.fillStyle = i === 6 ? '#fff' : 'rgba(255,255,255,0.45)'; ctx.font = `700 30px ${FONT}`;
    ctx.fillText(d.toLocaleDateString('en-GB', { weekday: 'narrow' }), cx, 668);
    ctx.beginPath(); ctx.arc(cx, 722, 26, 0, Math.PI * 2);
    if (mood) { ctx.fillStyle = MOOD_COLORS[mood - 1]; ctx.fill(); } else { ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 4; ctx.stroke(); }
  }
  // 2×2 stat tiles: calm dark cards, a small coloured dot by each label (no emoji, no colour washes)
  const m = moodOf(w.mood);
  const tiles = [
    ['#3B9BFF', 'Check-ins', `${w.checkins}/7`, w.checkins === 7 ? 'every single day' : 'days this week'],
    ['#30D158', 'Cravings beaten', String(w.beaten), w.sos ? `of ${w.sos} in SOS` : 'this week'],
    ['#FFD60A', 'Saved', S.money(w.saved, 0), 'this week'],
    [m ? MOOD_COLORS[m.v - 1] : '#BF5AF2', 'Mood', m ? m.l : '–', 'on average'],
  ];
  const TW = 450, TH = 290, GX = 40, X0 = (W - TW * 2 - GX) / 2, Y0 = 800;
  tiles.forEach(([c, label, big, unit], i) => {
    const x = X0 + (i % 2) * (TW + GX), y = Y0 + Math.floor(i / 2) * (TH + GX);
    roundRect(ctx, x, y, TW, TH, 44); ctx.fillStyle = '#111620'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.09)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.textAlign = 'left';
    ctx.beginPath(); ctx.arc(x + 52, y + 70, 12, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.62)'; ctx.font = `700 34px ${FONT}`; ctx.fillText(label, x + 80, y + 82);
    ctx.fillStyle = '#fff'; fitFont(ctx, big, 800, 92, TW - 80); ctx.fillText(big, x + 40, y + 195);
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.font = `600 30px ${FONT}`; ctx.fillText(unit, x + 40, y + 248);
  });
  // what my body did
  ctx.textAlign = 'center';
  let y = Y0 + TH * 2 + GX + 100;
  if (w.body.length) {
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.font = `700 36px ${FONT}`; ctx.fillText('My body this week', 540, y);
    for (const x of w.body.slice(0, 2)) {
      y += 76;
      ctx.fillStyle = '#fff'; fitFont(ctx, x.title, 800, 50, 860);
      const tw = ctx.measureText(x.title).width;
      ctx.fillText(x.title, 540 + 14, y);
      ctx.beginPath(); ctx.arc(540 - tw / 2 - 16, y - 16, 10, 0, Math.PI * 2); ctx.fillStyle = x.q.color || '#30D158'; ctx.fill();
    }
  } else {
    ctx.fillStyle = '#fff'; ctx.font = `800 52px ${FONT}`; ctx.fillText('One day at a time', 540, y + 40);
  }
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.font = `500 36px ${FONT}`; ctx.fillText(SLOGAN, 540, 1760);
  ctx.fillStyle = '#5aaeff'; ctx.font = `800 36px ${FONT}`; ctx.fillText('renuvia.app', 540, 1830);
  return new Promise((ok) => cv.toBlob((b) => ok(b), 'image/png'));
}
