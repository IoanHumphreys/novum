// Home tab: streaks, support card, tip of the day, buddies, money saved (and what it could buy), future you,
// milestones, today, body.
import { useState, useEffect } from '../../vendor/preact-htm.js';
import * as S from '../store.js';
import { GoalIcon, lineIcon } from '../goal-icons.js';
import { html, haptic, useNow, Icon, Ring, openSheet, SheetBar, Page, Segmented, Group, Legend, lazyOpen, Empty } from '../ui.js';
// Screens opened from Home load the first time they're used (lighter start-up)
const openProgress = lazyOpen(() => import('./progress.js'), 'openProgress');
// The workout logger loads only when a workout is started from Home
const startWorkout = lazyOpen(() => import('../fitness/logger.js'), 'startWorkout');
const openLogger = lazyOpen(() => import('../fitness/logger.js'), 'openLogger');
import { MILESTONES, healthFor, MOODS, MOOD_COLORS, WISH_IDEAS, SLOGAN, ADDICTIONS } from '../content.js';
import { InstallBanner } from '../install.js';
import { DataFullNote } from '../datafull.js';
import { ChallengesCard, useChallenges, challengeScore, refreshChallenges } from '../challenges.js';
import { BuddiesSection, refreshBuddies } from '../social.js';
import { ActivityBell, refreshActivity } from '../activity.js';
import { Avatar } from '../profile.js';
import { syncNow } from '../sync.js';
import { DAY, pad2, NEW_YEAR, fmtLeft, RING_LABEL, ringLeft, milestoneInfo, firstName, stageInfo, typeText, toggleTick, MoodFace, QuitIcon, AreaIcon } from '../shared.js';
import { hasAmount, amountText, AmountBar, QuickAdd, openAmount } from '../amounts.js';
const openNewYear = lazyOpen(() => import('./goals.js'), 'openNewYear');
import { openAddQuit, openQuitEditor, openTimeline, openSlip } from '../quits.js';
const openSos = lazyOpen(() => import('../sos.js'), 'openSos');
const openReasons = lazyOpen(() => import('../sos.js'), 'openReasons');
import { TipCard, FutureYou, reclaimed, hm, openTimeSheet } from '../future.js';
import { LetterCard, isUnlocked } from '../letters.js';
import { EventsCard, openPlans } from '../plans.js';
import { openShareSheet, cardFor } from '../celebrate.js';
import { nextUp, whenText, isToday as nudgeToday, goalOf, doneOf } from '../fitness/plan.js';
import { TrialCard } from '../billing.js';
const openNudges = lazyOpen(() => import('../fitness/nudges.js'), 'openNudges');
const tickNudge = lazyOpen(() => import('../fitness/nudges.js'), 'tick');

/* ============ SHARE A STREAK ============ */
function shareQuits(qs) {
  const now = Date.now();
  const days = Math.min(...qs.map((q) => S.quitElapsed(q, now) / DAY));
  openShareSheet(cardFor(qs, days, qs.reduce((a, q) => a + S.savedFor(q, S.quitElapsed(q, now)), 0)));
}
function openShareChooser(qs) {
  const now = Date.now();
  const d = (q) => Math.floor(S.quitElapsed(q, now) / DAY);
  const all = Math.floor(Math.min(...qs.map((q) => S.quitElapsed(q, now))) / DAY);
  openSheet((close) => html`<${SheetBar} title="Share a streak" right=${html`<button class="link b" onClick=${close}>Cancel</button>`} />
    <div class="sheet-body">
      <p class="muted center sheet-intro">Which streak would you like to share?</p>
      <div class="card list">
        ${qs.map((q) => html`<button class="row tap" key=${q.id} onClick=${() => { close(); setTimeout(() => shareQuits([q]), 350); }}>
          <span class="row-ic tinted" style=${`--c:${q.color}`}><${QuitIcon} q=${q} /></span>
          <span class="row-main"><span class="row-title">${q.label}</span><span class="row-sub">${d(q)} day${d(q) === 1 ? '' : 's'} free</span></span>
          <span class="row-chev">${Icon.chevron()}</span></button>`)}
        <button class="row tap" onClick=${() => { close(); setTimeout(() => shareQuits(qs), 350); }}>
          <span class="row-ic tinted" style="--c:#3B9BFF">${Icon.sparkle()}</span>
          <span class="row-main"><span class="row-title">All of them</span><span class="row-sub">${all} day${all === 1 ? '' : 's'} free of every one</span></span>
          <span class="row-chev">${Icon.chevron()}</span></button>
      </div>
    </div>`);
}

/* ============ HOME ============ */
// Today's workout: resume the one in progress, start the routine that's due, or head to Fitness to set one up
function WorkoutCard({ s, go }) {
  const f = s.fitness || {};
  const a = f.active;
  // The next workout: your planned days if you've planned any, otherwise the routine done longest ago
  const nu = nextUp(s);
  const next = nu?.r;
  const when = nu && !nu.today ? whenText(nu.k, Date.now(), true) : 'Up next';
  const doneToday = (f.workouts || []).some((w) => S.dayKey(new Date(w.start)) === S.dayKey());
  const [title, sub, btn, onClick] = a ? [a.name, 'Workout in progress', 'Resume', openLogger]
    : doneToday ? ['Trained today', next ? `Next: ${next.name}${nu.today ? '' : ` · ${when}`}` : 'Nice work', 'Open', () => go('fitness')]
      : next && nu.today ? [next.name, `Up next · ${next.ex.length} exercise${next.ex.length === 1 ? '' : 's'}`, 'Start', () => startWorkout(next)]
        : next ? [next.name, `Rest day today · ${when}`, 'Open', () => go('fitness')]
          : ['Start training', 'Pick a starter plan or log a workout', 'Go', () => go('fitness')];
  return html`<button class="card fx-home tap ${a ? 'live' : ''}" onClick=${onClick}>
    <span class="row-ic tinted fx-home-ic" style="--c:#30D158">${doneToday && !a ? Icon.check() : Icon.dumbbell()}</span>
    <span class="row-main"><span class="row-title">${title}</span><span class="row-sub">${sub}</span></span>
    <span class="btn btn-tinted sm">${btn}</span>
  </button>`;
}

const seenBurst = new Set();
export function Home({ s, go }) {
  // Only the counters tick every second (inside QuitCard/MoneyTicker); the rest refreshes each minute
  const now = useNow(60000);
  const today = S.dayKey();
  const ci = s.checkins[today];
  const monthly = s.quits.reduce((a, q) => a + (q.monthly || 0), 0);
  const hr = new Date(now).getHours();
  const greet = hr < 5 ? 'Up late' : hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening';
  const habits = s.goals.filter((g) => g.type === 'habit' && S.habitShows(g, today));
  const hasQuits = s.quits.length > 0;
  const sameStart = hasQuits && s.quits.every((q) => q.start === s.quits[0].start);
  const [badgeQuit, setBadgeQuit] = useState(null);
  const bq = s.quits.find((q) => q.id === badgeQuit) || s.quits[0];
  const bDays = bq ? S.quitElapsed(bq, now) / DAY : 0;
  const toNY = Math.ceil((NEW_YEAR - now) / DAY);
  const withHealth = s.quits.filter((q) => healthFor(q));
  // Share your streak: with several quits, the card counts the days you've been free of all of them
  const started = s.quits.filter((q) => S.quitElapsed(q, now) > 0);
  // One quit: share it straight away. Several: pick one, or "all of them" (days free of every one)
  const shareStreak = () => { haptic(); started.length === 1 ? shareQuits(started) : openShareChooser(started); };

  // Below "When it gets hard": the three cards most useful today ("For you today"), then everything else behind
  // "See everything". Worked out here on the phone from what's going on (a letter just opened, an event soon, a
  // milestone close), so Home stays short but nothing is lost.
  const letterReady = s.letters.some((l) => !l.openedAt && l.unlock?.type !== 'sos' && isUnlocked(l, s, now));
  const eventSoon = s.events.some((e) => !e.outcome && e.date >= S.dayKey(S.addDays(new Date(now), -3)) && e.date <= S.dayKey(S.addDays(new Date(now), 3)));
  const nextMs = hasQuits ? MILESTONES.find((m) => m.days > bDays) : null;
  const msClose = nextMs && nextMs.days - bDays <= 3;
  const canBuy = s.wishlist.some((w) => w.price <= savedNow(s, now));
  const chs = useChallenges();
  const cards = [
    { k: 'challenges', score: challengeScore(chs), show: chs.length > 0, render: () => html`<${ChallengesCard} />` },
    { k: 'letter', score: letterReady ? 100 : 0, show: letterReady, render: () => html`<${LetterCard} s=${s} />` },
    { k: 'events', score: eventSoon ? 90 : 35, show: hasQuits && s.events.some((e) => !e.outcome), render: () => hasQuits && html`<${EventsCard} s=${s} />` },
    { k: 'milestones', score: msClose ? 80 : 20, show: hasQuits, render: () => hasQuits && html`<section class="group">
      <div class="group-h-row">
        <h2 class="group-h">Milestones</h2>
        ${!sameStart && html`<${Segmented} small options=${s.quits.map((q) => ({ value: q.id, label: q.label }))} value=${bq.id} onChange=${setBadgeQuit} />`}
      </div>
      <div class="badges">
        ${MILESTONES.map((m, i) => {
          const got = bDays >= m.days;
          const next = !got && (i === 0 || bDays >= MILESTONES[i - 1].days);
          return html`<div class="badge ${got ? 'got' : ''} ${next ? 'next' : ''}">
            <div class="badge-medal">${got ? Icon.check() : m.short}</div>
            <div class="badge-l">${m.label}</div>
            <div class="badge-s">${got ? 'Earned' : `in ${fmtLeft(m.days - bDays)}`}</div>
          </div>`;
        })}
      </div>
      ${sameStart && s.quits.length > 1 && html`<p class="group-f">Counting for all of them, since you stopped at the same time.</p>`}
    </section>` },
    { k: 'body', score: 60, show: withHealth.length > 0, render: () => html`<section class="group">
      <h2 class="group-h">Right now in your body</h2>
      <div class="card list">
        ${withHealth.map((q) => {
          const h = S.quitElapsed(q, now) / 36e5;
          const st = stageInfo(q, h);
          return html`<button class="row tap body-row" onClick=${() => openTimeline(q.id)}>
            <span class="row-ic tinted" style="--c:${q.color}" title=${st.current ? st.current.area : "Getting started"}><${AreaIcon} area=${st.current ? st.current.area : 'Long term'} /></span>
            <span class="row-main">
              <span class="row-title">${st.current ? st.current.title : 'Just getting started'}</span>
              <span class="row-sub">${st.current ? st.current.text : 'Your first changes start within hours.'}</span>
              ${st.next && html`<span class="row-next">Next: ${st.next.title.toLowerCase()} in ${fmtLeft(st.next.h / 24 - h / 24)}</span>`}
            </span>
            <span class="row-chev">${Icon.chevron()}</span>
          </button>`;
        })}
      </div>
      <p class="group-f">General information, not medical advice.</p>
    </section>` },
    { k: 'wonback', score: canBuy ? 75 : 50, show: hasQuits, render: () => hasQuits && html`<${WonBack} s=${s} monthly=${monthly} now=${now} />` },
    { k: 'buddies', score: 40, show: true, render: () => html`<${BuddiesSection} />` },
    { k: 'tip', score: 30, show: hasQuits, render: () => hasQuits && html`<${TipCard} s=${s} />` },
    { k: 'future', score: 25, show: hasQuits, render: () => hasQuits && html`<${FutureYou} s=${s} />` },
    { k: 'ny', score: toNY > 0 && toNY <= 31 ? 45 : 10, show: true, render: () => (toNY > 0 ? html`
      <button class="card ny-card tap" onClick=${openNewYear}>
        <div class="ny-year">2027</div>
        <div class="ny-t">${toNY} day${toNY === 1 ? '' : 's'} to go. Plan your year.</div>
        <div class="ny-s">Pick goals for health, fitness, money and study. Start with ideas made for you.</div>
        <span class="btn btn-primary sm">See Ideas</span>
      </button>`
    : html`<button class="card ny-card tap" onClick=${openProgress}>
        <div class="ny-year">2027</div><div class="ny-t">See your year at a glance</div><span class="btn btn-primary sm">Open</span>
      </button>`) },
  ].filter((c) => c.show);
  const top = [...cards].sort((a, b) => b.score - a.score).slice(0, 3);
  const others = cards.filter((c) => !top.includes(c));
  const [showAll, setShowAll] = useState(false);

  // Pull down to refresh: sync data, buddies and activity
  const refresh = () => Promise.all([Promise.resolve(syncNow()).catch(() => {}), refreshBuddies(), refreshActivity(), refreshChallenges()]);
  return html`<${Page} title=${html`<span class="brand-mark"><img src="icons/icon-192-v5.png" alt="" width="28" height="28" /><span>Renuvia</span></span>`} brand eyebrow=${new Date(now).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
      sub=${SLOGAN} titleRight=${html`<${ActivityBell} />`} onRefresh=${refresh}>
    <p class="greet"><button class="greet-av" aria-label="Your profile" onClick=${() => go('profile')}><${Avatar} a=${s.social?.avatar} name=${firstName()} size=${36} /></button><span>${greet}${firstName() ? `, ${firstName()}` : ''}.</span></p>
    <${InstallBanner} />
    <${TrialCard} />
    <${DataFullNote} from=${0.999} />

    ${!hasQuits && html`<section class="group first"><h2 class="group-h">Training</h2><${WorkoutCard} s=${s} go=${go} /><${NudgesToday} s=${s} /></section>`}

    <section class="group ${hasQuits ? 'first' : ''}">
      ${started.length ? html`<div class="group-h-row"><h2 class="group-h">Your streaks</h2>
        <button class="link sm b share-link" onClick=${shareStreak}>${Icon.share()} Share</button></div>`
      : html`<h2 class="group-h">${hasQuits ? 'Your streaks' : 'Get started'}</h2>`}
      ${hasQuits ? html`<div class="stack">
        ${s.quits.map((q) => html`<${QuitCard} key=${q.id} q=${q} />`)}
        ${s.quits.length < ADDICTIONS.length && html`<${AddQuitCard} />`}
      </div>` : html`<button class="card add-first tap" onClick=${openAddQuit}>
        <span class="row-ic" style="background:#3B9BFF">${Icon.plus()}</span>
        <span class="row-main"><span class="row-title">Track something you’re quitting</span><span class="row-sub">Vaping, smoking, alcohol and more</span></span>
        <span class="row-chev">${Icon.chevron()}</span>
      </button>`}
    </section>

    <${FinishSetup} s=${s} go=${go} />

    <section class="group">
      <h2 class="group-h">Today</h2>
      <button class="card checkin-card tap" onClick=${() => go('checkin')}>
        ${ci && ci.mood ? html`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${Icon.checks()}</span>
          <span class="cc-main"><b>Checked in · Feeling ${MOODS[ci.mood - 1].l}</b>
            <span>${s.quits.map((q) => `${q.label} craving ${ci[q.id] ?? '–'}/10`).join(' · ')}</span></span>`
        : html`
          <span class="row-ic tinted cc-ic" style="--c:#3B9BFF">${Icon.checkin()}</span>
          <span class="cc-main"><b>How are you today?</b><span>Mood, cravings and sleep in 20 seconds</span></span>`}
        <span class="row-chev">${Icon.chevron()}</span>
      </button>
      ${hasQuits && html`<div class="mt8"><${WorkoutCard} s=${s} go=${go} /><${NudgesToday} s=${s} /></div>`}
      ${habits.map((g) => html`<div class="mt8" key=${g.id}><${HabitTickRow} g=${g} /></div>`)}
    </section>

    ${hasQuits && html`<section class="group">
      <h2 class="group-h">When it gets hard</h2>
      <div class="card support">
        <button class="sup-sos" onClick=${openSos}>
          <span class="row-ic tinted sos-line" style="--c:#5AC8FA"><${GoalIcon} g=${{ icon: 'waves' }} /></span>
          <span class="row-main"><span class="sos-t">Having a craving?</span><span class="sos-s">Breathe through it with SOS. It will pass.</span></span>
          <span class="row-chev">${Icon.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${() => openSlip()}>
          <span class="row-ic tinted" style="--c:#30D158">${Icon.refresh()}</span><span class="row-main">Slipped up? <b>Reset without the guilt</b></span><span class="row-chev">${Icon.chevron()}</span>
        </button>
        <button class="sup-slip" onClick=${openPlans}>
          <span class="row-ic tinted" style="--c:#5E5CE6">${Icon.calendar()}</span><span class="row-main">Tough day coming? <b>Plan ahead</b></span><span class="row-chev">${Icon.chevron()}</span>
        </button>
        ${s.reasons.length > 0
          ? html`<button class="sup-why" onClick=${openReasons}>
              <span class="why-k">Remember why</span>
              <span class="why-t">“${s.reasons[Math.floor(now / 864e5) % s.reasons.length].text}”</span>
            </button>`
          : html`<button class="sup-why add" onClick=${openReasons}>
              <span class="why-k">Remember why</span>
              <span class="why-add">+ Add your reasons for quitting</span>
            </button>`}
      </div>
    </section>`}
    ${top.length > 0 && html`<section class="group for-you"><h2 class="group-h">For you today</h2></section>`}
    ${top.map((c) => html`<div class="fy-item" key=${c.k}>${c.render()}</div>`)}
    ${others.length > 0 && (showAll
      ? others.map((c) => html`<div class="fy-item" key=${c.k}>${c.render()}</div>`)
      : html`<button class="see-all" onClick=${() => { haptic(); setShowAll(true); }}>See everything ${Icon.chevron()}</button>`)}
  <//>`;
}

// Money saved and time reclaimed in one card: money on the left (tap: Saving for), time on the right
// (tap: how long it took you each day), and what the money could buy underneath.
function WonBack({ s, monthly, now }) {
  const t = reclaimed(s, now);
  if (!(monthly > 0) && !t.perDay) return null;
  const hrs = t.hours >= 10 ? Math.round(t.hours) : t.hours.toFixed(1);
  // Shown per week if that's how every cost was entered
  const paid = s.quits.filter((q) => q.monthly > 0);
  const weekly = paid.length > 0 && paid.every((q) => q.costPer === 'week');
  return html`<section class="group">
    <h2 class="group-h">What you’ve won back</h2>
    <div class="card money-card wb-card">
      <div class="wb-cols">
        ${monthly > 0 && html`<button class="wb-col tap" onClick=${openWishlist}>
          <span class="kicker">${Icon.pound()} Money</span>
          <${MoneyTicker} quits=${s.quits} />
          <span class="mc-sub">${weekly ? `${S.money(monthly / S.WEEKS_PER_MONTH, 0)} a week` : `${S.money(monthly, 0)} a month`} · ${S.money(monthly * 12, 0)} a year</span>
        </button>`}
        ${t.perDay > 0 && html`<button class="wb-col tap" onClick=${openTimeSheet}>
          <span class="kicker">${Icon.clock()} Time</span>
          <div class="mc-big">${hrs}<small> hrs</small></div>
          <span class="mc-sub">About ${hm(t.perDay)} a day</span>
        </button>`}
      </div>
      ${monthly > 0 && html`<button class="wb-wish tap" onClick=${openWishlist}><${WishLine} s=${s} /></button>`}
    </div>
  </section>`;
}

export function MoneyTicker({ quits }) {
  const now = useNow(1000);
  return html`<div class="mc-big">${S.money(quits.reduce((a, q) => a + S.savedFor(q, S.quitElapsed(q, now)), 0))}</div>`;
}

// Same shape as a quit card, under your counters: tap to start another one
export function AddQuitCard() {
  return html`<button class="card quit-card qc-add tap" onClick=${openAddQuit} aria-label="Add something else to quit">
    <div class="qc-head"><span class="qc-add-ic">${Icon.plus()}</span><span class="qc-label">Quitting something else?</span></div>
    <div class="qc-body">
      <div class="qc-time" aria-hidden="true">
        <span><b>0</b><small>days</small></span><span><b>00</b><small>hrs</small></span><span><b>00</b><small>min</small></span>
      </div>
      <span class="qc-add-ring" aria-hidden="true">${Icon.plus()}</span>
    </div>
    <div class="qc-foot">Smoking, alcohol, gambling, energy drinks and more. Each gets its own counter.</div>
  </button>`;
}

export function QuitCard({ q }) {
  const now = useNow(1000);
  const startMs = S.quitStart(q).getTime();
  // Quit day set in the future: count down to it
  if (startMs > now) {
    const { d, h, m } = S.splitDuration(startMs - now);
    return html`<button class="card quit-card tap" onClick=${() => openQuitEditor(q.id)} style="--qc:${q.color}">
      <div class="qc-head"><span class="qc-ic" style=${`--c:${q.color}`}><${QuitIcon} q=${q} /></span><span class="qc-label">${q.label}: quit day coming up</span></div>
      <div class="qc-body"><div class="qc-time">
        <span><b>${d}</b><small>${d === 1 ? 'day' : 'days'}</small></span><span><b>${pad2(h)}</b><small>hrs</small></span><span><b>${pad2(m)}</b><small>min</small></span>
      </div></div>
      <div class="qc-foot">Your counter starts ${S.quitStart(q).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}. You’ve got this.</div>
    </button>`;
  }
  const ms = S.quitElapsed(q, now);
  const { d, h, m, s: sec } = S.splitDuration(ms);
  const days = ms / DAY;
  const mi = milestoneInfo(days);
  // A milestone reached in the last day: one light burst around the ring, once per app launch
  const burst = !!mi.prev && days - mi.prev.days < 1 && !seenBurst.has(`${q.id}:${mi.prev.days}`);
  if (burst) seenBurst.add(`${q.id}:${mi.prev.days}`);
  return html`<button class="card quit-card tap" onClick=${() => openQuitEditor(q.id)} style="--qc:${q.color}">
    <div class="qc-head"><span class="qc-ic" style=${`--c:${q.color}`}><${QuitIcon} q=${q} /></span><span class="qc-label">${q.label} free</span>
      ${q.monthly > 0 && html`<span class="qc-saved">${S.money(S.savedFor(q, ms))} saved</span>`}</div>
    <div class="qc-body">
      <div class="qc-time">
        <span><b>${d}</b><small>${d === 1 ? 'day' : 'days'}</small></span>
        <span><b>${pad2(h)}</b><small>hrs</small></span>
        <span><b>${pad2(m)}</b><small>min</small></span>
        <span class="qc-sec"><b>${pad2(sec)}</b><small>sec</small></span>
      </div>
      <${Ring} pct=${mi.pct} size=${70} stroke=${8} color=${q.color} live className=${burst ? 'ring-burst' : ''}>
        ${mi.next
          ? html`<span class="ring-txt" aria-label=${`Next milestone ${RING_LABEL[mi.next.days]}, ${ringLeft(mi.next.days - days)} to go`}><small>next</small><b>${RING_LABEL[mi.next.days]}</b><small>in ${ringLeft(mi.next.days - days)}</small></span>`
          : html`<span class="ring-txt">${lineIcon('trophy')}</span>`}
      <//>
    </div>
    <div class="qc-foot">${mi.next ? `Next milestone: ${mi.next.label}, in ${fmtLeft(mi.next.days - days)}` : 'Every milestone earned. Legend.'}</div>
  </button>`;
}

export function HabitTickRow({ g }) {
  const done = (g.ticks || []).includes(S.dayKey());
  const st = S.habitStreak(g);
  // A card the same size as the others under Today (check-in, Day One)
  if (hasAmount(g)) {
    return html`<div class="card checkin-card habit-card tap" role="button" tabindex="0" onClick=${() => { haptic(); openAmount(g.id); }}>
    <span class="row-ic tinted cc-ic" style=${`--c:${g.color}`}><${GoalIcon} g=${g} /></span>
    <span class="cc-main"><b>${g.name}</b>
      <span>${done ? `Done · ${amountText(g)}` : amountText(g)}</span><${AmountBar} g=${g} /></span>
    ${done ? html`<button class="tick on" style="--c:${g.color}" aria-label=${`${g.name} done today. Change the amount`} onClick=${(e) => { e.stopPropagation(); openAmount(g.id); }}>${Icon.check()}</button>` : html`<${QuickAdd} g=${g} />`}
  </div>`;
  }
  return html`<div class="card checkin-card habit-card">
    <span class="row-ic tinted cc-ic" style=${`--c:${g.color}`}><${GoalIcon} g=${g} /></span>
    <span class="cc-main"><b>${g.name}</b>
      <span>${st.value > 0 ? `${st.value} ${st.unit} streak` : typeText(g)}</span></span>
    <button class="tick ${done ? 'on' : ''}" style="--c:${g.color}" aria-pressed=${done} aria-label=${`Mark ${g.name} done today`}
      onClick=${(e) => { e.stopPropagation(); toggleTick(g.id); }}>${Icon.check()}</button>
  </div>`;
}

/* ============ WHAT YOUR MONEY COULD BUY ============ */
export const savedNow = (s, now = Date.now()) => s.quits.reduce((a, q) => a + S.savedFor(q, S.quitElapsed(q, now)), 0);

// About how much quitting saves a week (from what each started quit used to cost)
const weeklySaving = (s, now = Date.now()) => s.quits.filter((q) => S.quitElapsed(q, now) > 0).reduce((a, q) => a + (q.monthly || 0), 0) * 12 / 52;
// A calm line icon for a goal, from its name (no emoji)
function wishIcon(name = '') {
  const n = name.toLowerCase();
  if (/game|console|laptop|computer|pc\b/.test(n)) return Icon.laptop();
  if (/phone/.test(n)) return Icon.phone();
  if (/earbud|headphone|audio|speaker/.test(n)) return Icon.headphones();
  if (/gym|weights|bike|fitness/.test(n)) return Icon.dumbbell();
  if (/takeaway|meal|dinner|food|restaurant/.test(n)) return Icon.heart();
  if (/\b(weekend|trip|holiday|away|flight|travel|city|beach)\b/.test(n)) return Icon.compass();
  if (/trainer|shoe|clothes|jacket|outfit/.test(n)) return Icon.person();
  if (/gig|festival|ticket|concert|show/.test(n)) return Icon.star();
  if (/camera/.test(n)) return Icon.camera();
  return Icon.gift();
}
const readyBy = (left, weekly, now) => (weekly > 0 ? new Date(now + (left / weekly) * 7 * DAY) : null);
const shortDate = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

// Treat yourself at a milestone: going through the next few milestones in order, each gets the cheapest goal
// still on the list that you'll have saved for by then (so the treats grow as you go)
function milestoneRewards(s, items, saved, weekly, now) {
  const days = Math.max(0, ...s.quits.map((q) => S.quitElapsed(q, now))) / DAY;
  const left = [...items].sort((a, b) => a.price - b.price);
  const out = [];
  for (const m of MILESTONES.filter((x) => x.days > days && x.days >= 7).slice(0, 5)) {
    const by = saved + (weekly * (m.days - days)) / 7;
    const i = left.findIndex((w) => w.price <= by);
    if (i >= 0) { out.push({ m, w: left[i] }); left.splice(i, 1); }
  }
  return out;
}

export function WishLine({ s }) {
  const now = useNow(60000);
  const saved = savedNow(s, now);
  const items = [...s.wishlist].sort((a, b) => a.price - b.price);
  if (!items.length) return html`<div class="wish-line add"><span class="wish-ic">${Icon.gift()}</span> What could it buy? <b>Add something to save for</b></div>`;
  const got = items.filter((w) => w.price <= saved);
  const next = items.find((w) => w.price > saved);
  return html`<div class="wish-line">
    ${got.length > 0 && html`<div class="wl-got">${Icon.check()} That’s ${got[got.length - 1].name}${got.length > 1 ? ` and ${got.length - 1} more` : ''}</div>`}
    ${next && html`<div class="wl-next"><span>Next: ${next.name}</span><b>${Math.floor((saved / next.price) * 100)}%</b></div>
      <div class="wl-bar"><i style="width:${Math.min(100, (saved / next.price) * 100)}%"></i></div>`}
  </div>`;
}

export function openWishlist() { openSheet((close) => html`<${Wishlist} close=${close} />`, { tall: true }); }

export function Wishlist({ close }) {
  const [s, setS] = useState(S.getState());
  useEffect(() => S.subscribe(setS), []);
  const now = useNow(1000);
  const saved = savedNow(s, now);
  const weekly = weeklySaving(s, now);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const items = [...s.wishlist].sort((a, b) => a.price - b.price);
  const have = new Set(s.wishlist.map((w) => w.name.toLowerCase()));
  const add = (w) => { haptic(10); S.update((d) => { d.wishlist.push({ id: S.uid(), emoji: '', name: w.name.trim().slice(0, 40), price: +w.price }); }); };
  const valid = name.trim() && parseFloat(price) > 0;
  const rewards = milestoneRewards(s, items, saved, weekly, now);
  // Renu's take: worked out here on the phone (no AI call)
  const nextUp = items.find((w) => w.price > saved);
  const take = !items.length ? 'Add something you’d love, and Renu works out when your savings get you there.'
    : !weekly ? 'Add what each quit used to cost you (tap a quit on Home) and Renu can say when you’ll get there.'
      : nextUp ? `At about ${S.money(weekly, 0)} a week, you’ll have enough for ${nextUp.name.charAt(0).toLowerCase() + nextUp.name.slice(1)} by ${shortDate(readyBy(nextUp.price - saved, weekly, now))}.${rewards[0] ? ` At ${rewards[0].m.label}, treat yourself to ${rewards[0].w.name.charAt(0).toLowerCase() + rewards[0].w.name.slice(1)}?` : ''}`
        : 'You could buy everything on your list already. Time to add something bigger, or treat yourself.';
  return html`
    <${SheetBar} title="What it could buy" right=${html`<button class="link b" onClick=${close}>Done</button>`} />
    <div class="sheet-body wl-sheet">
      <div class="card ai-card wl-hero">
        <div class="wl-k">Saved by quitting</div>
        <div class="wl-big">${S.money(saved)}</div>
        ${weekly > 0 && html`<div class="wl-rate">About ${S.money(weekly, 0)} a week</div>`}
        <div class="wl-take"><span class="wl-take-k">${Icon.sparkle()} Renu’s take</span><p>${take}</p></div>
      </div>

      ${items.length > 0 && html`<${Group} header="Saving for">
        ${items.map((w) => {
          const pct = Math.min(1, saved / w.price);
          const when = pct < 1 ? readyBy(w.price - saved, weekly, now) : null;
          return html`<div class="row wish-row" key=${w.id}>
            <span class="row-ic ai-ic">${wishIcon(w.name)}</span>
            <span class="row-main"><span class="row-title">${w.name}</span>
              <span class="row-sub">${pct >= 1 ? 'You could buy this now' : `${S.money(w.price - saved, 0)} to go${when ? ` · ready around ${shortDate(when)}` : ''}`}</span>
              <span class="wl-bar"><i style="width:${pct * 100}%"></i></span></span>
            <span class="row-detail">${S.money(w.price, 0)}</span>
            <button class="icon-btn muted" aria-label=${`Remove ${w.name}`} onClick=${() => S.update((d) => { d.wishlist = d.wishlist.filter((x) => x.id !== w.id); })}>${Icon.trash()}</button>
          </div>`;
        })}
      <//>`}

      ${rewards.length > 0 && html`<${Group} header="Treat yourself at" footer="Renu matched your list to your next milestones, by what you’ll have saved by then.">
        ${rewards.map(({ m, w }) => html`<div class="row wl-rw" key=${m.days}>
          <span class="row-ic ai-ic">${Icon.medal()}</span>
          <span class="row-main"><span class="row-title">${m.label}</span><span class="row-sub">${w.name}</span></span>
          <span class="row-detail">${S.money(w.price, 0)}</span>
        </div>`)}
      <//>`}

      <${Group} header="Add your own">
        <div class="wish-add">
          <input placeholder="e.g. Festival ticket" maxlength="40" value=${name} onInput=${(e) => setName(e.target.value)} aria-label="What you’d like" />
          <span class="wish-price">£<input type="number" inputmode="decimal" placeholder="0" value=${price} onInput=${(e) => setPrice(e.target.value)} aria-label="Price" /></span>
          <button class="btn sm wl-add" disabled=${!valid} onClick=${() => { add({ name, price: parseFloat(price) }); setName(''); setPrice(''); }}>Add</button>
        </div>
      <//>
      ${WISH_IDEAS.some((w) => !have.has(w.name.toLowerCase())) && html`<section class="group"><h2 class="group-h">Ideas</h2>
        <div class="wl-ideas">${WISH_IDEAS.filter((w) => !have.has(w.name.toLowerCase())).map((w) => html`<button key=${w.name} class="wl-idea" onClick=${() => add(w)}>
          <span class="wl-idea-ic">${wishIcon(w.name)}</span><span>${w.name}</span><b>${S.money(w.price, 0)}</b></button>`)}</div>
        <p class="group-f">Rough prices. Tap one to add it.</p></section>`}
    </div>`;
}

// Finish setting up (v157): Day Zero now only asks what's needed to start counting; the rest is offered here until
// it's done or the card is closed. Each item opens the screen that sets it.

// Today's nudges under the workout card, ticked from here. Shown only when there are some today; See All opens Nudges.
function NudgesToday({ s }) {
  const today = (s.fitness.nudges || []).filter((n) => nudgeToday(n));
  if (!today.length) return null;
  const left = today.reduce((a, n) => a + goalOf(n) - doneOf(n), 0);
  return html`<div class="card list mt8 home-nudges">
    <div class="home-nudges-h"><span>${left ? `Nudges · ${left} left today` : 'Nudges · all done today'}</span><button class="link sm" onClick=${() => { haptic(); openNudges(); }}>See All</button></div>
    ${today.slice(0, 3).map((n) => {
      const goal = goalOf(n), done = doneOf(n), full = done >= goal;
      return html`<div class=${`row nudge-row ${full ? 'full' : ''}`} key=${n.id}>
        <button class="nudge-main" onClick=${() => { haptic(); openNudges(); }}>
          <span class="row-ic tinted" style="--c:#5AC8FA">${lineIcon(n.icon)}</span>
          <span class="row-main"><span class="row-title">${n.name}</span><span class="row-sub">${full ? 'Done for today' : goal > 1 ? `${done} of ${goal}` : 'To do'}</span></span>
        </button>
        <button class=${`nudge-tick ${full ? 'on' : ''}`} aria-label=${full ? `${n.name} done. Tap to undo one` : `Tick off ${n.name}`} onClick=${() => tickNudge(n.id, full ? -1 : 1)}>
          ${full || goal === 1 ? Icon.check() : html`<span class="nudge-frac">${done}/${goal}</span>`}
        </button>
      </div>`;
    })}
  </div>`;
}
const openBodyEditor = lazyOpen(() => import('./me.js'), 'openBodyEditor');
const openProgrammes = lazyOpen(() => import('../fitness/routines.js'), 'openProgrammes');
function FinishSetup({ s }) {
  if (!s.setupShort || s.setupCardDone) return null; // only for accounts set up with the short Day Zero
  const items = [
    !s.reasons.length && { k: 'why', t: 'Add your reasons', d: 'Renuvia shows them when cravings hit', ic: 'heart', go: openReasons },
    !s.profile.heightCm && { k: 'body', t: 'Add your height and weight', d: 'For BMI and tracking changes', ic: 'ui:scale', go: openBodyEditor },
    !s.fitness.routines.length && !s.fitness.workouts.length && { k: 'train', t: 'Pick a starter training plan', d: 'It’ll be waiting in Fitness', ic: 'dumbbell', go: openProgrammes },
    !(s.fitness.nudges || []).length && { k: 'nudge', t: 'Add a nudge', d: 'Like a protein shake twice a day', ic: 'ui:bell', go: openNudges },
  ].filter(Boolean);
  if (!items.length) return null;
  const close = () => { haptic(); S.update((d) => { d.setupCardDone = true; }); };
  return html`<section class="group">
    <div class="group-h-row"><h2 class="group-h">Finish setting up</h2><button class="link sm" onClick=${close}>Not Now</button></div>
    <div class="card list">${items.map((x) => html`<button class="row tap" key=${x.k} onClick=${() => { haptic(); x.go(); }}>
      <span class="row-ic ai-ic">${lineIcon(x.ic)}</span>
      <span class="row-main"><span class="row-title">${x.t}</span><span class="row-sub">${x.d}</span></span>
      <span class="row-chev">${Icon.chevron()}</span></button>`)}</div>
  </section>`;
}
